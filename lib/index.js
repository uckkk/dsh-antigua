import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "安提瓜和巴布达国";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 安提瓜和巴布达（Antigua and Barbuda）的首都、人口（万）、货币与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Antigua and Barbuda（安提瓜和巴布达）", capital: "圣约翰", population_wan: 10, currency: "XCD", continent: "北美洲" } }))(args),
  }));
}

export { apply, inject, name };
