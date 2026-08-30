import {BlockUnit,StimBank,SubInfo,TaskSettings,TrialBuilder,mountTaskApp,next_trial_id,
  parsePsyflowConfig,reset_trial_counter,type CompiledTrial} from 'psyflow-web';
import {run_trial} from './src/run_trial';
type Settings=TaskSettings & Record<string,unknown>;

export function buildTrials(settings:Settings,stimBank:StimBank):CompiledTrial[] {
  reset_trial_counter();
  const trials:CompiledTrial[]=[];
  const wait=(id:string)=>{
    const trial=new TrialBuilder({trial_id:id,block_id:id,trial_index:-1,condition:id}).excludeFromReduced();
    trial.unit(id).addStim(stimBank.get(id)).waitAndContinue({keys:[String(settings.continue_key)]});
    trials.push(trial.build());
  };
  wait('instruction');
  const block=new BlockUnit({block_id:'aut',block_idx:0,settings,n_trials:Number(settings.total_trials)});
  block.seed=Number(settings.overall_seed);
  block.generate_conditions({weights:settings.resolve_condition_weights()});
  block.conditions.forEach((condition,index)=>{
    const trial=new TrialBuilder({trial_id:next_trial_id(),block_id:'aut',trial_index:index,condition});
    trial.setTrialState('block_idx',0);
    run_trial(trial,condition,{settings,stimBank});trials.push(trial.build());
  });
  wait('good_bye');return trials;
}

export async function main(root:HTMLElement):Promise<unknown> {
  const response=await fetch(new URL('./config/config.yaml',import.meta.url));
  if(!response.ok)throw new Error(`Config load failed: ${response.status}`);
  const parsed=parsePsyflowConfig(await response.text(),import.meta.url);
  const settings=TaskSettings.from_dict(parsed.task_config) as Settings;settings.triggers=parsed.trigger_config;
  const subInfo=new SubInfo(parsed.subform_config),stimBank=new StimBank(parsed.stim_config);
  return mountTaskApp({root,task_id:'H000125-alternative-uses-task',task_name:String(settings.task_name),
    settings,subInfo,stimBank,buildTrials:()=>buildTrials(settings,stimBank)});
}
export default main;
