const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, 'todos.json');
const usage = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

class InputError extends Error {}

function load() {
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return { nextId: 1, tasks: [] };
    throw error;
  }
}

function save(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function requireTitle(words) {
  const title = words.join(' ').trim();
  if (!title) throw new InputError('Tên việc không được rỗng.');
  return title;
}

function parseAdd(args) {
  const dueIndex = args.indexOf('--due');
  if (dueIndex === -1) return { title: requireTitle(args) };

  const due = args[dueIndex + 1];
  if (dueIndex === 0 || args.length !== dueIndex + 2 || !/^\d{4}-\d{2}-\d{2}$/.test(due ?? '')) {
    throw new InputError('Dùng --due YYYY-MM-DD sau tên việc.');
  }
  const date = new Date(`${due}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== due) {
    throw new InputError(`Ngày hạn không hợp lệ: ${due}.`);
  }
  return { title: requireTitle(args.slice(0, dueIndex)), due };
}

function formatTask(task) {
  const due = task.due ? ` (hạn ${task.due})` : '';
  return `#${task.id} [${task.done ? 'x' : ' '}] ${task.title}${due}`;
}

function findTask(tasks, value) {
  const id = Number(value);
  if (!/^\d+$/.test(value ?? '') || !Number.isSafeInteger(id) || id < 1) {
    throw new InputError('Số việc phải là số nguyên dương.');
  }
  const task = tasks.find(item => item.id === id);
  if (!task) throw new InputError(`Không có việc #${id}.`);
  return task;
}

function main([command, ...args]) {
  switch (command) {
    case 'add': {
      const fields = parseAdd(args);
      const data = load();
      const task = { id: data.nextId, ...fields, done: false };
      data.tasks.push(task);
      data.nextId += 1;
      save(data);
      return `Đã thêm #${task.id}: ${task.title}`;
    }
    case 'list': {
      const { tasks } = load();
      if (!tasks.length) return 'Chưa có việc nào.';
      return tasks.map(formatTask).join('\n');
    }
    case 'done': {
      const data = load();
      const task = findTask(data.tasks, args[0]);
      task.done = true;
      save(data);
      return `Đã xong #${task.id}: ${task.title}`;
    }
    case 'rename': {
      const title = requireTitle(args.slice(1));
      const data = load();
      const task = findTask(data.tasks, args[0]);
      task.title = title;
      save(data);
      return `Đã đổi tên #${task.id}: ${task.title}`;
    }
    case 'delete': {
      if (args.length !== 1) throw new InputError('Dùng delete <số>.');
      const data = load();
      const task = findTask(data.tasks, args[0]);
      data.tasks = data.tasks.filter(item => item.id !== task.id);
      save(data);
      return `Đã xóa #${task.id}: ${task.title}`;
    }
    default:
      throw new InputError(usage);
  }
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error(error instanceof InputError ? error.message : `Lỗi dữ liệu: ${error.message}`);
  process.exitCode = 1;
}
