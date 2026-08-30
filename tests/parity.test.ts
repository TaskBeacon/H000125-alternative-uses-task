import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parsePsyflowConfig,TaskSettings,StimBank,type TrialSnapshot} from 'psyflow-web';
import {buildTrials} from '../main';
import {pendingOutcome,splitIdeas} from '../src/utils';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.resolve(root,'../T000125-alternative-uses-task');
const text=fs.readFileSync(`${root}/config/config.yaml`,'utf8');
const config=parsePsyflowConfig(text);
const settings=TaskSettings.from_dict(config.task_config);
settings.triggers=config.trigger_config;
const trials=buildTrials(settings,new StimBank(config.stim_config));

describe('AUT canonical alignment',()=>{
  it('keeps identical full config,real trial plans and native schedule',()=>{
    expect(text).toBe(fs.readFileSync(`${source}/config/config.yaml`,'utf8'));
    const objects=trials.filter(t=>!t.exclude_from_reduced);
    expect(objects.map(t=>t.condition)).toEqual(['tin_can','brick','towel']);
    for(const trial of objects){
      expect(trial.units.map(u=>u.unit_label)).toEqual(['ready','generation','saved']);
      expect(trial.units[1].duration).toBe(120);
      expect(trial.units[1].response_cfg?.terminate_on_response).toBe(false);
      expect(trial.units[1].response_cfg?.keys).toEqual(['return']);
      expect(trial.units[2].duration).toBe(1);
      expect(trial.trial_state?.object_name).toBe((settings.object_names as Record<string,string>)[trial.condition]);
    }
  });
  it('preserves Chinese segmentation and all pending fields for blank/repeated/incomplete text',()=>{
    const f=JSON.parse(fs.readFileSync(`${root}/references/validation/python_parity.json`,'utf8'));
    for(const row of f){
      expect(splitIdeas(row.text)).toEqual(row.ideas);
      expect(pendingOutcome(row.text)).toEqual(row.outcome);
    }
  });
  it('real compiled finalizers never infer human scores from text or key hit',()=>{
    const trial=trials.find(t=>!t.exclude_from_reduced)!;
    for(const text of ['','用途一；用途一','未写完']){
      const state={...trial.trial_state};
      const snapshot:TrialSnapshot={trial_id:trial.trial_id,block_id:trial.block_id,trial_index:trial.trial_index,condition:trial.condition,
        units:{generation:{response_text:text,hit:true}},trial_state:state};
      for(const finalize of trial.finalizers)finalize(snapshot,{getReducedRows:()=>[],sumReducedField:()=>0},
        {setTrialState:(key,value)=>{state[key]=value;},getUnitState:(label,key)=>snapshot.units[label]?.[key]});
      expect(state.coding_status).toBe('pending_human_review');
      for(const key of ['fluency','originality','flexibility','feasibility'])expect(state[key]).toBeNull();
      expect(state.submitted_segment_count).toBe(splitIdeas(text).length);
    }
  });
  it('ships byte-identical offline coding and pure Python helpers',()=>{
    for(const file of ['scripts/coding.py','src/utils.py','references/coding_codebook.md']){
      expect(fs.readFileSync(`${root}/${file}`,'utf8')).toBe(fs.readFileSync(`${source}/${file}`,'utf8'));
    }
  });
});
