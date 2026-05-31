import { trpc } from '~/utils/trpc';
import { useState } from 'react';
import type { NextPageWithLayout } from './_app';

const IndexPage: NextPageWithLayout = () => {
  const [title, setTitle] = useState('');


  const { data: todos, refetch } = trpc.todo.getAll.useQuery();


  const createTodo = trpc.todo.create.useMutation({
    onSuccess: () => {
      refetch(); 
      setTitle(''); 
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTodo.mutate({ title });
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-800 py-8">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8">
          Todo App
        </h1>

        {/* Add todo form */}
        <form onSubmit={handleSubmit} className="mb-8 flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Buy milk..."
            className="flex-1 px-4 py-2 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            disabled={createTodo.isPending}
          />
          <button
            type="submit"
            disabled={createTodo.isPending || !title.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createTodo.isPending ? 'Adding...' : 'Add'}
          </button>
        </form>

        {/* Todo list */}
        <div className="bg-gray-900 rounded-lg">
          {todos?.length === 0 && (
            <p className="text-gray-400 text-center py-8">
              No todos yet. Add one above!
            </p>
          )}
          <ul className="divide-y divide-gray-800">
            {todos?.map((todo) => (
              <li key={todo.id} className="p-4 hover:bg-gray-800">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => {
                      // We'll add toggle functionality later
                    }}
                    className="w-5 h-5"
                  />
                  <span className={`flex-1 text-gray-200 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                    {todo.title}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(todo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default IndexPage;