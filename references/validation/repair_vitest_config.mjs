export default {
  root:'E:/Taskbeacon/H000125-alternative-uses-task',
  cacheDir:'E:/Taskbeacon/tmp/aut125-repair-vite-cache',
  server:{fs:{allow:['E:/Taskbeacon']}},
  resolve:{alias:{'psyflow-web':'E:/Taskbeacon/psyflow-web-rng116-publish/src/index.ts'}},
  test:{
    environment:'jsdom',
    globals:true,
    include:[
      'tests/parity.test.ts',
      '../psyflow-web-rng116-publish/tests/unit/stage-plugin.test.ts',
      '../psyflow-web-rng116-publish/tests/unit/task-settings.test.ts',
      '../psyflow-web-rng116-publish/tests/unit/stim-bank.test.ts',
      '../psyflow-web-rng116-publish/tests/unit/block-unit.test.ts'
    ]
  }
};
