import { z } from "zod";
import { router, publicProcedure } from "../trpc";

const createTodoSchema = z.object({
  title: z.string().min(1).max(100),
});

export const todoRouter = router({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const todos = await ctx.prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
    return todos;
  }),

  create: publicProcedure
    .input(createTodoSchema)
    .mutation(async ({ ctx, input }) => {
      const todo = await ctx.prisma.todo.create({
        data: { title: input.title },
      });
      return todo;
    }),
});