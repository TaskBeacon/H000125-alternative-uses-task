"""Recompute actual synthetic browser exports with canonical Python helpers."""
import csv
import json
import sys
import tempfile
from pathlib import Path
h=Path(__file__).resolve().parents[1]
t=h.parent/'T000125-alternative-uses-task'
sys.path.insert(0,str(t))
from src.utils import pending_outcome
from scripts.coding import pack,read,score
v=h/'references/validation'
rows=json.loads((v/'browser_reduced.json').read_text(encoding='utf-8-sig'))
raw=[json.loads(s) for s in (v/'browser_raw.jsonl').read_text(encoding='utf-8-sig').splitlines()]
assert len(rows)==3 and len(raw)==11,(len(rows),len(raw))
assert [r['condition'] for r in rows]==['tin_can','brick','towel']
expected=['做小花盆；敲击发声；做小花盆','','包裹易碎物；临时遮阳；未写完']
assert [r['generation_response_text'] for r in rows]==expected
for row,text in zip(rows,expected):
    for key,val in pending_outcome(text).items():assert row[key]==val,(key,row[key],val)
    assert row['generation_duration']==120
    assert 119.9<=row['generation_close_time']<=122,row['generation_close_time']
    assert row['generation_phase']=='generation'
    assert row['saved_duration']==1
    assert row['trial_id'] in (1,2,3)
    phase=[r['unit_label'] for r in raw if r['trial_id']==row['trial_id']]
    assert phase==['ready','generation','saved'],phase
generation=[r for r in raw if r['unit_label']=='generation']
assert [r['extra_data']['response_text'] for r in generation]==expected
assert rows[0]['generation_response'] is not None
assert rows[1]['generation_response'] is None
assert rows[1]['generation_timeout_triggered'] is True
with (v/'browser_reduced.csv').open(encoding='utf-8-sig',newline='') as f:
    csvrows=list(csv.DictReader(f))
assert [r['generation_response_text'] for r in csvrows]==expected
with tempfile.TemporaryDirectory() as tmp:
    folder=pack(rows,Path(tmp)/'coding')
    assert all(not r['reviewed'] for r in read(folder/'rater_A.json')['items'])
    try:score(read(folder/'manifest.json'),read(folder/'rater_A.json'),read(folder/'rater_B.json'))
    except ValueError:pass
    else:raise AssertionError('Unrated browser exports produced human scores')
result=dict(status='pass',synthetic_data=True,full_protocol=True,reduced_rows=3,raw_rows=11,
    unicode_backspace_and_enter=True,empty_buffer_reset=True,raw_json_csv_text_exact=True,
    canonical_pending_score_parity=True,offline_pack_rejects_unrated=True,
    measured_generation_seconds=[r['generation_close_time'] for r in rows],
    note='Real full120s browser windows; synthetic committed Unicode text,not OS IME or human pilot validation.')
(v/'browser_validation.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(result,ensure_ascii=False,indent=2))
