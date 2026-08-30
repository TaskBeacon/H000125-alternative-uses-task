import {set_trial_context,type TrialBuilder,type TaskSettings,type StimBank} from 'psyflow-web';
import {pendingOutcome} from './utils';
type Settings=TaskSettings & Record<string,unknown>;

export function run_trial(trial:TrialBuilder,condition:string,
  {settings,stimBank}:{settings:Settings;stimBank:StimBank}):TrialBuilder {
  const objectName=(settings.object_names as Record<string,string>)[condition];
  const triggers=settings.triggers as Record<string,number>;
  trial.setTrialState('object_name',objectName);
  trial.setTrialState('requested_duration_s',Number(settings.generation_duration));
  trial.setTrialState('synthetic_fixture',false);
  const ready=trial.unit('ready').addStim(stimBank.get('ready'));
  set_trial_context(ready,{trial_id:trial.trial_id,phase:'ready',deadline_s:null,
    valid_keys:[String(settings.continue_key)],block_id:trial.block_id,condition_id:condition,stim_id:'ready'});
  ready.waitAndContinue({keys:[String(settings.continue_key)]}).to_dict();
  const generation=trial.unit('generation').addStim(stimBank.get_and_format('object_prompt',{object_name:objectName}),
    stimBank.get('generation_hint'),stimBank.get('editor'),stimBank.get('entry_hint'));
  set_trial_context(generation,{trial_id:trial.trial_id,phase:'generation',deadline_s:Number(settings.generation_duration),
    valid_keys:settings.generation_keys as string[],block_id:trial.block_id,condition_id:condition,
    stim_id:'object_prompt+editor+generation_hint+entry_hint',task_factors:{object_name:objectName,response_mode:'whole_buffer_text'}});
  generation.captureResponse({keys:settings.generation_keys as string[],duration:Number(settings.generation_duration),
    terminate_on_response:false,onset_trigger:triggers.generation_onset,
    timeout_trigger:triggers.generation_no_return_timeout}).to_dict();
  const saved=trial.unit('saved').addStim(stimBank.get('saved'));
  set_trial_context(saved,{trial_id:trial.trial_id,phase:'saved',deadline_s:Number(settings.saved_duration),valid_keys:[],
    block_id:trial.block_id,condition_id:condition,stim_id:'saved'});
  saved.show({duration:Number(settings.saved_duration),onset_trigger:triggers.saved_onset}).to_dict();
  trial.finalize((snapshot,_runtime,helpers)=>{
    const text=String(snapshot.units.generation?.response_text??'');
    Object.entries(pendingOutcome(text)).forEach(([k,v])=>helpers.setTrialState(k,v));
  });
  return trial;
}
