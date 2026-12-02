'use strict';

const { contextBridge, ipcRenderer } = require('electron');

const call = channel => async data => {
  const reply = await ipcRenderer.invoke(channel, data);
  if (!reply.ok) throw new Error(reply.error);
  return reply.data;
};

contextBridge.exposeInMainWorld('pip', {
  poll: call('pip:poll'),
  close: call('pip:close'),
});
