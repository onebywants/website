import { apiOrigin, publicApis } from '../site';

export const dynamic = 'force-static';

function inline(text: string) {
  return text.replace(/\s+/g, ' ').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replace(/([\\[\]`*])/g, '\\$1');
}

export async function GET() {
  const apis = await publicApis();
  const lines = [
    '# OneByWants', '',
    '> OneByWants builds PriShare for photo privacy and APIs for apps and AI agents.', '',
    '## APIs', '',
    '- [API directory for agents](' + apiOrigin + '/llms.txt) — Find available services and their endpoints.',
    '- [Agent skills](' + apiOrigin + '/.well-known/agent-skills/index.json) — Find tools and usage examples.',
    ...apis.flatMap(api => [
      '', '### ' + inline(api.name), '',
      inline(api.description),
      ...(api.id === 'web-table-query' ? [
        'For example, sum purchases above a threshold without downloading all rows. Tables rendered only by JavaScript are unsupported.',
      ] : []),
      '',
      '- [' + inline(api.name) + ' documentation](' + api.url + ')',
      '- [Quick start](' + api.url + '.md)',
      '- [OpenAPI 3.1](' + api.url + '/openapi.json)',
    ]),
    '', '## Products and company',
    '',
    '- [Products](https://onebywants.com/products/) — Browse software and APIs.',
    '- [PriShare](https://onebywants.com/products/prishare/) — Hide sensitive details in photos before sharing.',
    '- [About OneByWants](https://onebywants.com/about/) — Learn about the company.',
    '- [Contact](https://onebywants.com/contact/) — Ask about products and support.',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
