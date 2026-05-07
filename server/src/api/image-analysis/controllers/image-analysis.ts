import { Context } from "koa";
import { analyzeImage } from "../services/gemini";

export default {
  async analyze(ctx: Context) {
    const file = (ctx.request.files as any)?.image;

    if (!file) {
      return ctx.badRequest("No image uploaded");
    }

    const filePath = file.filepath;

    try {
      const result = await analyzeImage(filePath);

      return ctx.send({
        success: true,
        result,
      });

    } catch (error: any) {
      return ctx.internalServerError("Analysis failed", {
        error: error?.message || "Unknown error",
      });
    }
  },
};