# Builds games/botest.html.  python3 build.py [output path]
import pathlib,sys
d=pathlib.Path(__file__).resolve().parent
r=lambda n:(d/n).read_text()
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else d.parent/"games"/"botest.html"
out.write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bo Test Quest</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@600;700;800&family=Frank+Ruhl+Libre:wght@700&display=swap">
<style>
{r("style.css")}</style></head><body>
<div class="wrap"><main class="wrap" id="app"></main><a class="lib-back" href="../">&larr; All games</a></div>
<script>
{r("content.js")}
{r("test.js")}
{r("dia.js")}
{r("engine.js")}</script>
</body></html>
''');print(out,out.stat().st_size)
