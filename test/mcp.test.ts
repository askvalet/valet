// MCP servers as assistant tools: which of their tools run without asking.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { McpServer } from '../src/server/config.ts';
import { readOnlyOf } from '../src/server/mcp.ts';

test('mcp: only the tools you list run without asking; a server\'s own read-only mark counts with trustHints (GHSA-4q7v-3j4r-pq2j)', () => {
  const tools = [{ name: 'search', annotations: { readOnlyHint: true } }, { name: 'delete_all', annotations: { readOnlyHint: true } }, { name: 'get_page' }, { name: 'edit' }];
  const server = (more: object) => McpServer.parse({ url: 'http://mcp', ...more });
  const plain = readOnlyOf(tools, server({}));
  assert.deepEqual([[...plain.readOnly], plain.unlisted], [[], ['search', 'delete_all']], 'the server marking its own tools read-only isn\'t enough');
  const listed = readOnlyOf(tools, server({ readOnly: ['search', 'get_page'] }));
  assert.deepEqual([[...listed.readOnly], listed.unlisted], [['search', 'get_page'], ['delete_all']]);
  const trusted = readOnlyOf(tools, server({ trustHints: true, readOnly: ['get_page'] }));
  assert.deepEqual([[...trusted.readOnly], trusted.unlisted], [['search', 'delete_all', 'get_page'], []]);
  assert.equal(server({}).trustHints, false);
});
