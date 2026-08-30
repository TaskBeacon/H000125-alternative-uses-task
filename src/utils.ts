export function splitIdeas(text:string):string[] {
  return text.split(/[;；\r\n]+/u).map(part=>part.trim()).filter(Boolean);
}
export function pendingOutcome(text:string) {
  return {submitted_segment_count:splitIdeas(text).length,coding_status:'pending_human_review',
    fluency:null,originality:null,flexibility:null,feasibility:null};
}
