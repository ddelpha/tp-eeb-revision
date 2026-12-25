"""Convert the handbook after editing guide.md. Requires Pandoc."""
import json,re,subprocess
from pathlib import Path
src=Path('guide.md').read_text()
parts=re.split(r'^## \d+ \| ',src,flags=re.M)[1:]
def render(part):
    s=subprocess.check_output(['pandoc','-f','gfm','-t','html','--wrap=none'],input=part.split('\n',1)[1],text=True)
    return re.sub('<colgroup>.*?</colgroup>','',s,flags=re.S).replace('<table','<div class="scroll"><table').replace('</table>','</table></div>')
Path('chapters.js').write_text('const chapters = '+json.dumps(['']+list(map(render,parts)),ensure_ascii=False,indent=2))
