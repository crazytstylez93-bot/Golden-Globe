"""Builds data/admin1_23.json: province / state borders per country for the country maps (v23).
Source: Natural Earth 10m admin-1 states and provinces (public domain).
Steps (in a scratch folder):
  curl -O https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson
  npm i mapshaper@0.6.102
  npx mapshaper ne_10m_admin_1_states_provinces.geojson -filter 'admin!="United States of America"' \
    -each "grp=(DISSOLVE.indexOf(admin)>=0&&region)?region:name" -dissolve admin,grp -simplify 1.2% keep-shapes \
    -filter-islands min-vertices=4 -o format=geojson precision=0.01 a1_s2.geojson
  (DISSOLVE = the countries with very fine units, merged into their regions — see the list below)
  python3 tools/build_admin1.py a1_s2.geojson
Then replace the ADM23 line in the data block of GOLDEN_GLOBE.html with the new json."""
import json,sys,os
DISSOLVE=["United Kingdom","Slovenia","Latvia","Philippines","Uganda","Italy","France","Russia","Macedonia","Azerbaijan","Thailand","Malta","Vietnam","Spain","Japan","Burkina Faso","Hungary","India"]
ALIAS={"Dominican Republic":"Dominican Rep.","Democratic Republic of the Congo":"Dem. Rep. Congo","Central African Republic":"Central African Rep.","Equatorial Guinea":"Eq. Guinea","Bosnia and Herzegovina":"Bosnia and Herz.","Solomon Islands":"Solomon Is.","Falkland Islands":"Falkland Is.","French Southern and Antarctic Lands":"Fr. S. Antarctic Lands","Northern Cyprus":"N. Cyprus","South Sudan":"S. Sudan","Western Sahara":"W. Sahara","Swaziland":"eSwatini","North Macedonia":"Macedonia","Czech Republic":"Czechia","Ivory Coast":"Côte d'Ivoire","East Timor":"Timor-Leste","Republic of the Congo":"Congo","Republic of Serbia":"Serbia","United Republic of Tanzania":"Tanzania","The Bahamas":"Bahamas","Guinea Bissau":"Guinea-Bissau"}
root=os.path.join(os.path.dirname(__file__),"..")
d=json.load(open(sys.argv[1]));names={c["n"] for c in json.load(open(os.path.join(root,"data","world21.json")))["countries"]}
def rings(g):
    if not g:return []
    return g["coordinates"] if g["type"]=="Polygon" else [r for p in g["coordinates"] for r in p]
out={}
for f in d["features"]:
    p=f["properties"];n=ALIAS.get(p["admin"],p["admin"])
    rs=[[[round(x,2),round(y,2)] for x,y in r] for r in rings(f["geometry"])];rs=[r for r in rs if len(r)>=4]
    if rs and n in names: out.setdefault(n,[]).append({"n":p["grp"] or "Unnamed area","r":rs})
json.dump(out,open(os.path.join(root,"data","admin1_23.json"),"w",encoding="utf8"),separators=(",",":"),ensure_ascii=False)
print("countries",len(out),"units",sum(len(v) for v in out.values()))
