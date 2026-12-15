// =====================================================================
// Smart Grocery & Health Hub - n8n server list
// ---------------------------------------------------------------------
// This is the ONLY file you edit to change which n8n server is used.
//
// How it works:
//   1. The page tries the FIRST server in the list.
//   2. If it cannot connect (server off, tunnel down, no internet to it),
//      the page automatically tries the NEXT server.
//   3. If a server answers (even with an error such as "unknown store"),
//      that answer is shown. The page does NOT retry, so nothing is saved twice.
//
// To add a server:   copy one line below and change name + url.
// To change order:   move the lines up or down (top = tried first).
// To turn one off:   delete the line or put // in front of it.
//
// url = only the server address. Do NOT add /webhook/... at the end.
// =====================================================================
window.SG_SERVERS = [
  { name: 'Docker n8n (demo)',  url: 'https://n8n.gowriautomations.com' },
  { name: 'Tutor cloud n8n',    url: 'https://s30.n8n.alexaiautomations.com' }
  // { name: 'Local test',      url: 'http://localhost:5678' }
];

// Name of the server that answered last (useful when you debug in the browser console).
window.SG_ACTIVE_SERVER = '';

// Use instead of fetch(): sgFetch('/webhook/sg02-gateway', options)
window.sgFetch = async function (path, options) {
  var servers = window.SG_SERVERS || [];
  var lastErr = null;
  for (var i = 0; i < servers.length; i++) {
    try {
      var res = await window.fetch(servers[i].url + path, options);
      window.SG_ACTIVE_SERVER = servers[i].name;
      return res;
    } catch (err) {
      lastErr = err;
      // A TypeError means the browser could not connect at all -> try the next server.
      // Any other error means a server answered -> stop and show it.
      if (!(err instanceof TypeError)) throw err;
      console.warn('[Smart Grocery] ' + servers[i].name + ' not reachable, trying next server...');
    }
  }
  throw lastErr || new Error('No n8n server is configured in servers.js');
};
