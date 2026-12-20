"""Fetch one representative image for each catalog entry.

Images are selected from the project's public README when possible. GitHub's
generated social preview is a stable fallback for repositories without an
embedded screenshot. The result is a small local WebP so the catalogue works
on GitHub Pages without hotlinking remote media at runtime.
"""

from __future__ import annotations

import io
import json
import os
import re
import sys
import time
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "public" / "api" / "projects.json"
COVERS = ROOT / "public" / "covers"
INDEX = COVERS / "index.json"
HEADERS = {
    "Accept": "application/vnd.github.raw+json",
    "User-Agent": "open-game-atlas-cover-fetcher/0.1",
}
if os.environ.get("GITHUB_TOKEN"):
    HEADERS["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}

# A small hand-curated layer keeps the catalogue visual-first when a repository
# has no useful README image. These are public images published by the project
# itself or its official showcase. The source is recorded in index.json.
COVER_OVERRIDES = {
    "godot": "https://raw.githubusercontent.com/godotengine/godot-design/master/screenshots/editor_tps_demo_1920x1080.jpg",
    "bevy": "https://bevy.org/processed_images/3d_scene.69298694e9f252c6.png",
    "o3de": "https://o3de.org/wp-content/uploads/2023/05/Gaming.jpg",
    "stride": "https://stride3d.net/images/external/script-editor.png",
    "gdevelop": "https://raw.githubusercontent.com/4ian/GDevelop/master/newIDE/GDevelop%20screenshot.png",
    "blender": "https://code.blender.org/wp-content/uploads/2018/12/springrg.jpg",
    "armory": "https://armory3d.com/img/git.jpg",
    "phaser": "https://i.ytimg.com/vi/XLhi9IW0rxg/maxresdefault.jpg",
    "playcanvas": "https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/4373/625081/6AB32D-image-25.jpg",
    "luanti": "https://www.luanti.org/media/gallery/1.jpg",
    "blenderproc": "https://raw.githubusercontent.com/DLR-RM/BlenderProc/main/images/debug.jpg",
    "colyseus": "https://colyseus.io/_astro/overview.9b65d41c_Rpaqu.webp",
    "threejs": "https://threejs.org/files/projects/2131960929290252576.jpg",
    "babylonjs": "https://www.babylonjs.com/assets/videos/texturedAreaLights.jpg",
    "raylib": "https://raw.githubusercontent.com/raysan5/raylib/master/examples/core/core_3d_camera_free.png",
    "defold": "https://defold.com/images/games/family_bay-full.webp",
    "panda3d": "http://www3.panda3d.org/wp-content/uploads/2018/12/444.png",
    "wicked-engine": "https://github.com/turanszkij/wickedengine-gifs/raw/main/videoprojectors.gif",
    "terrain3d": "https://raw.githubusercontent.com/TokisanGames/Terrain3D/main/doc/docs/images/terrain3d.jpg",
    "godot-voxel": "https://raw.githubusercontent.com/Zylann/godot_voxel/master/doc/source/images/textured-terrain.jpg",
    "openmw": "https://openmw.org/wp-content/uploads/2025/11/image.png",
    "comfyui": "https://github.com/user-attachments/assets/59232d56-277e-4144-9a77-9fc972925874",
    "diffusers": "https://raw.githubusercontent.com/huggingface/diffusers/main/docs/source/en/imgs/diffusers_library.jpg",
    "makehuman": "https://static.makehumancommunity.org/top50.jpg",
    "blendergis": "https://raw.githubusercontent.com/wiki/domlysz/blenderGIS/Blender28x/gif/bgis_demo_delaunay.gif",
    "openember": "https://raw.githubusercontent.com/opencodepers/openember/main/assets/screenshots/ui_layout_1600x900.png",
    "vibe-texture-designer": "https://raw.githubusercontent.com/ViniCortez/VibeTextureDesigner/main/docs/brand/banner.png",
    "eteru-threejs-vfx": "https://raw.githubusercontent.com/SunneV/Eteru-ThreeJS-VFX/main/docs/media/combat-mist.webp",
    "threadfit": "https://raw.githubusercontent.com/ycwdjb599-hub/ThreadFit/main/examples/ac03/sample/motion-preview.gif",
}


def github_parts(url: str) -> tuple[str, str] | None:
    parsed = urlparse(url)
    if parsed.hostname not in {"github.com", "www.github.com"}:
        return None
    parts = [part for part in parsed.path.split("/") if part]
    if len(parts) < 2:
        return None
    return parts[0], parts[1]


def readme_images(owner: str, repo: str, branch: str) -> list[str]:
    readme_url = f"https://api.github.com/repos/{owner}/{repo}/readme"
    response = requests.get(readme_url, headers=HEADERS, timeout=20)
    if response.status_code != 200:
        return []

    content_type = response.headers.get("content-type", "")
    if "raw+json" in content_type or "text/" in content_type:
        markdown = response.text
    else:
        payload = response.json()
        import base64

        markdown = base64.b64decode(payload.get("content", "")).decode("utf-8", errors="ignore")

    candidates: list[str] = []
    candidates.extend(re.findall(r"!\[[^\]]*\]\(([^)\s]+)", markdown))
    candidates.extend(re.findall(r"<img[^>]+src=[\"']([^\"']+)", markdown, flags=re.IGNORECASE))

    resolved: list[str] = []
    for candidate in candidates:
        candidate = candidate.strip().strip("<>").split("#", 1)[0]
        lowered = candidate.lower()
        if not candidate or any(token in lowered for token in ("shields.io", "badge", "codecov", "actions/", "discord")):
            continue
        if candidate.startswith("//"):
            candidate = "https:" + candidate
        elif candidate.startswith("/"):
            candidate = f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}{candidate}"
        elif not candidate.startswith(("http://", "https://")):
            candidate = urljoin(f"https://raw.githubusercontent.com/{owner}/{repo}/{branch}/README.md", candidate)
        if "/blob/" in candidate and "github.com" in candidate:
            candidate = candidate.replace("https://github.com/", "https://raw.githubusercontent.com/").replace("/blob/", "/")
        if candidate not in resolved:
            resolved.append(candidate)
    def candidate_score(url: str) -> int:
        lowered = url.lower()
        score = 0
        for token in ("screenshot", "demo", "editor", "game", "scene", "terrain", "render", "showcase", "preview", "feature", "banner", "example"):
            if token in lowered:
                score += 4
        for token in ("logo", "icon", "avatar", "profile", "badge", "sponsor", "user", "github"):
            if token in lowered:
                score -= 4
        if lowered.endswith((".jpg", ".jpeg", ".png", ".webp", ".avif")):
            score += 1
        if lowered.endswith(".gif"):
            score -= 1
        return score

    ranked = sorted(((candidate_score(url), url) for url in resolved), reverse=True)
    return [url for score, url in ranked if score >= 0]


def download_image(url: str) -> bytes | None:
    try:
        response = requests.get(url, headers={"User-Agent": HEADERS["User-Agent"]}, timeout=30)
        if response.status_code != 200 or len(response.content) < 2048:
            return None
        content_type = response.headers.get("content-type", "").lower()
        if "image" not in content_type and Path(urlparse(url).path).suffix.lower() not in IMAGE_EXTENSIONS:
            return None
        Image.open(io.BytesIO(response.content)).verify()
        return response.content
    except Exception:
        return None


def site_preview(url: str) -> tuple[bytes | None, str]:
    try:
        response = requests.get(url, headers={"User-Agent": HEADERS["User-Agent"]}, timeout=20)
        if response.status_code != 200:
            return None, ""
        match = re.search(
            r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\'][^>]+content=["\']([^"\']+)',
            response.text,
            flags=re.IGNORECASE,
        )
        if not match:
            match = re.search(
                r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:image|twitter:image)["\']',
                response.text,
                flags=re.IGNORECASE,
            )
        if not match:
            return None, ""
        image_url = urljoin(url, match.group(1))
        return download_image(image_url), image_url
    except Exception:
        return None, ""


def write_cover(project_id: str, raw: bytes, accent: str, title: str = "", subtitle: str = "") -> None:
    try:
        image = Image.open(io.BytesIO(raw)).convert("RGB")
        image = ImageOps.fit(image, (1200, 800), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    except Exception:
        # Clean editorial specimen fallback if a site blocks automated image fetches.
        image = Image.new("RGB", (1200, 800), "#f3f2ee")
        draw = ImageDraw.Draw(image)
        draw.rectangle([72, 72, 1128, 728], fill=accent)
        draw.rectangle([108, 108, 1092, 692], fill="#171816")
        try:
            font_lg = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 68)
            font_sm = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 28)
        except Exception:
            font_lg = ImageFont.load_default()
            font_sm = ImageFont.load_default()
        draw.text((156, 310), (title or project_id)[:28], fill="#f7f6f2", font=font_lg)
        if subtitle:
            draw.text((156, 405), subtitle[:42], fill=accent, font=font_sm)
    image.save(COVERS / f"{project_id}.webp", "WEBP", quality=84, method=6)


def main() -> None:
    refresh_all = "--refresh" in sys.argv
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    COVERS.mkdir(parents=True, exist_ok=True)
    existing: dict[str, dict[str, str]] = {}
    if INDEX.exists():
        try:
            existing = json.loads(INDEX.read_text(encoding="utf-8")).get("covers", {})
        except Exception:
            existing = {}
    sources: dict[str, dict[str, str]] = {}

    for project in catalog["projects"]:
        project_id = project["id"]
        cover_file = COVERS / f"{project_id}.webp"
        if not refresh_all and cover_file.exists() and cover_file.stat().st_size > 2048 and project_id in existing:
            sources[project_id] = existing[project_id]
            continue

        parts = github_parts(project["repository"])
        selected_url = ""
        source_kind = "site"
        raw: bytes | None = None

        override = COVER_OVERRIDES.get(project_id)
        if override:
            raw = download_image(override)
            if raw:
                selected_url = override
                source_kind = "curated-project-showcase"

        if not raw and parts:
            owner, repo = parts
            repo_meta = requests.get(f"https://api.github.com/repos/{owner}/{repo}", headers=HEADERS, timeout=20)
            branch = "main"
            if repo_meta.status_code == 200:
                branch = repo_meta.json().get("default_branch", "main")
            for candidate in readme_images(owner, repo, branch):
                raw = download_image(candidate)
                if raw:
                    selected_url = candidate
                    source_kind = "readme"
                    break
            if not raw:
                selected_url = f"https://opengraph.githubassets.com/1/{owner}/{repo}"
                raw = download_image(selected_url)
                source_kind = "github-social-preview"

        if not raw:
            raw, selected_url = site_preview(project["homepage"])
            if raw:
                source_kind = "site-og-image"

        if not raw:
            write_cover(
                project_id,
                b"",
                project.get("accent", "#2f5ce5"),
                title=project.get("name", project_id),
                subtitle=project.get("license", ""),
            )
            selected_url = project["repository"]
            source_kind = "theme-fallback"
        else:
            write_cover(project_id, raw, project.get("accent", "#2f5ce5"))

        sources[project_id] = {
            "path": f"covers/{project_id}.webp",
            "source": selected_url,
            "project": project["repository"],
            "kind": source_kind,
        }
        print(f"{project_id}\t{source_kind}\t{selected_url}", flush=True)
        time.sleep(0.1)

    INDEX.write_text(json.dumps({"snapshot": catalog["snapshot"], "covers": sources}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
