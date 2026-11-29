import Container from "../../../../shared/container";
import type { Todo } from "../../types";

export async function createTodo(
  userId: string,
  title: string
): Promise<Todo> {
  const trimmedTitle = title?.trim();
  if (!trimmedTitle) {
    throw new Error("タイトルは必須です");
  }

  if (trimmedTitle.length > 200) {
    throw new Error("タイトルは200文字以内にしてください");
  }

  const repository = Container.getTodoRepository();
  return await repository.create(userId, trimmedTitle);
}

