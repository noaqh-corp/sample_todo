import { describe, it, expect, beforeEach } from "vitest";
import { createTodo } from "./handler";
import Container from "../../../../shared/container";
import { TodoRepositoryMock } from "../../../../adapter/repository/mock/TodoRepository";

describe("createTodo", () => {
  beforeEach(() => {
    Container.clear();
  });

  it("ログイン中のユーザーのTodoを作成できる", async () => {
    Container.override("TodoRepository", new TodoRepositoryMock());

    const todo = await createTodo("user-1", "テストTodo");

    expect(todo).toMatchObject({
      userId: "user-1",
      title: "テストTodo",
      completed: false,
    });
    expect(todo.id).toBeDefined();
  });

  it("200文字のタイトルを作成できる", async () => {
    Container.override("TodoRepository", new TodoRepositoryMock());

    const title = "a".repeat(200);
    await expect(createTodo("user-1", title)).resolves.toMatchObject({ title });
  });

  it("201文字のタイトルを拒否する", async () => {
    Container.override("TodoRepository", new TodoRepositoryMock());

    await expect(createTodo("user-1", "a".repeat(201))).rejects.toThrow();
  });

  it("タイトルが空の場合はエラーがthrowされる", async () => {
    Container.override("TodoRepository", new TodoRepositoryMock());

    await expect(createTodo("user-1", "")).rejects.toThrow();
  });
});

