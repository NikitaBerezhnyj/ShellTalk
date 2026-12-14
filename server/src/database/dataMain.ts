import { deleteRecords } from "./dataDelete";
import { addFieldToUsers, addFieldToMessages } from "./dataUpdate";

type FieldType = "string" | "number" | "boolean";

type FieldValueType<T extends FieldType> = T extends "string"
  ? string
  : T extends "number"
    ? number
    : T extends "boolean"
      ? boolean
      : never;

async function questions(): Promise<void> {
  const inquirer = await import("inquirer");

  const mainMenu = await inquirer.default.prompt<{ script: string }>({
    name: "script",
    type: "list",
    message: "Виберіть скрипт для виконання:",
    choices: ["Додати нове поле", "Видалити записи"]
  });

  handleUserChoice(mainMenu.script);
}

async function handleUserChoice(choice: string): Promise<void> {
  const inquirer = await import("inquirer");

  try {
    switch (choice) {
      case "Додати нове поле": {
        const updateModelMenu = await inquirer.default.prompt<{ updateModelOption: string }>({
          name: "updateModelOption",
          type: "list",
          message: "До якого розділу ви хочете додати поле?",
          choices: ["Користувачі", "Повідомлення"]
        });

        const fieldTypeMenu = await inquirer.default.prompt<{ fieldType: FieldType }>({
          name: "fieldType",
          type: "list",
          message: "Оберіть тип поля:",
          choices: ["string", "number", "boolean"]
        });

        const fieldType = fieldTypeMenu.fieldType;

        const fieldNameMenu = await inquirer.default.prompt<{ fieldName: string }>({
          name: "fieldName",
          type: "input",
          message: "Введіть назву нового поля:",
          validate: input => (input.trim() ? true : "Назва поля не може бути порожньою.")
        });

        const fieldName = fieldNameMenu.fieldName;

        let fieldValue: FieldValueType<typeof fieldType>;

        switch (fieldType) {
          case "string": {
            const stringValue = await inquirer.default.prompt<{ value: string }>({
              name: "value",
              type: "input",
              message: `Введіть значення для поля "${fieldName}" (тип: string):`
            });
            fieldValue = stringValue.value as FieldValueType<"string">;
            break;
          }

          case "number": {
            const numberValue = await inquirer.default.prompt<{ value: string }>({
              name: "value",
              type: "input",
              message: `Введіть значення для поля "${fieldName}" (тип: number):`,
              validate: input =>
                !isNaN(Number(input)) ? true : "Введіть коректне числове значення."
            });
            fieldValue = Number(numberValue.value) as FieldValueType<"number">;
            break;
          }

          case "boolean": {
            const booleanValue = await inquirer.default.prompt<{ value: boolean }>({
              name: "value",
              type: "list",
              message: `Виберіть значення для поля "${fieldName}" (тип: boolean):`,
              choices: [
                { name: "true", value: true },
                { name: "false", value: false }
              ]
            });
            fieldValue = booleanValue.value as FieldValueType<"boolean">;
            break;
          }

          default:
            throw new Error("Невідомий тип поля.");
        }

        switch (updateModelMenu.updateModelOption) {
          case "Користувачі": {
            await addFieldToUsers(fieldType, fieldName, fieldValue);
            break;
          }
          case "Повідомлення": {
            await addFieldToMessages(fieldType, fieldName, fieldValue);
            break;
          }
          default: {
            console.log("Невідомий вибір.");
          }
        }
        break;
      }

      case "Видалити записи": {
        const deleteMenu = await inquirer.default.prompt<{ deleteOption: string }>({
          name: "deleteOption",
          type: "list",
          message: "Що ви хочете видалити?",
          choices: ["Усі записи", "Користувачів", "Повідомлення"]
        });

        switch (deleteMenu.deleteOption) {
          case "Усі записи": {
            await deleteRecords("all");
            break;
          }
          case "Користувачів": {
            await deleteRecords("users");
            break;
          }
          case "Повідомлення": {
            await deleteRecords("messages");
            break;
          }
          default: {
            console.log("Невідомий вибір.");
          }
        }
        break;
      }

      default:
        console.log("Невідомий вибір.");
    }
  } catch (error) {
    console.error(`Помилка: ${(error as Error).message}`);
  }
}

questions();
