"""Prepare the Godot demo from a fresh repository checkout (Python 3 and Node.js)."""
import hashlib, json, shutil, subprocess, tempfile, urllib.request, zipfile
from pathlib import Path
here = Path(__file__).resolve().parent
repo = here.parent
def fetch(url, path, digest=None):
    with urllib.request.urlopen(url,timeout=120) as stream:
        data=stream.read()
    if digest and hashlib.sha256(data).hexdigest()!=digest:
        raise ValueError(url)
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(data)
with tempfile.TemporaryDirectory() as work:
    package=Path(work)/'plugin.zip'
    fetch('https://github.com/TokisanGames/Terrain3D/releases/download/v1.1.0-stable/Terrain3D_v1.1.0-stable.zip',package,'51b78bc758f5759cbc8eaaab14e5cf4e8661717e265fdd760f5abf945f15b243')
    with zipfile.ZipFile(package) as z:
        z.extractall(here)
    (here/'demo/.gdignore').touch()
    slider=here/'addons/terrain_3d/src/double_slider.gd'
    slider.write_text(slider.read_text().replace('var ds: int = es.get_setting("interface/editor/display_scale")','var ds: int = int(es.get_setting("interface/editor/display_scale")) if es.has_setting("interface/editor/display_scale") else 0'))
    fetch('https://github.com/effekseer/EffekseerForGodot4/releases/download/1.80.5.1/EffekseerForGodot4-180_5_1.zip',package,'1a4987f748156b4707659e9b96b9e28dad42614e2862dc63ec0da8408e089cb6')
    with zipfile.ZipFile(package) as z:
        z.extractall(work)
    shutil.copytree(Path(work)/'EffekseerForGodot4-180_5_1/addons',here/'addons',dirs_exist_ok=True)
base='https://raw.githubusercontent.com/effekseer/EffekseerForGodot4/8706d2917c2487efac3a4943c16a10dfcfc5b127/Demo/effects/samples/'
fetch(base+'Simple_Turbulence_Fireworks.efkefc',here/'fx/burst.efkefc')
for f in ['Texture/Particle01.png','Texture/Particle02.png']:
    fetch(base+f,here/'fx'/f)
for f in ['Jayley-V8.glb','Credits.txt']:
    shutil.copy(repo/'dist'/f,here/f)
subprocess.run(['node','--input-type=module','-e',"""import {harbour} from './harbour.mjs';import fs from 'node:fs';fs.writeFileSync('godot/harbour.json',JSON.stringify(harbour(),(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v))"""],cwd=repo,check=True)
