import { Expense } from '../types/Expense';
import { useExpensesStore } from '../store/expensesStore';
import { formatCurrency } from '../utils/calculations';
import { formatTime } from '../utils/dateHelpers';

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const ExpenseItem = ({ expense, onEdit, onDelete }: ExpenseItemProps) => {
  const { categories } = useExpensesStore();
  const category = categories.find(c => c.id === expense.categoryId) || categories[categories.length - 1] || { id: '', name: 'Other', color: '#6B7280' };
  const timeString = formatTime(expense.date);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div
          className="w-4 h-4 rounded-full flex-shrink-0"
          style={{ backgroundColor: category.color }}
        />
        <div className="flex-1 min-w-0">
          <div className="font-medium text-gray-900 dark:text-white truncate">{category.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {expense.note ? (
              <span>
                {expense.note}
                {timeString && <span className="ml-2">• {timeString}</span>}
              </span>
            ) : (
              <span>{timeString || 'No note'}</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 ml-2 flex-shrink-0">
        <span className="font-semibold text-gray-900 dark:text-white">
          {formatCurrency(expense.amount)}
        </span>
        <button
          onClick={() => onEdit(expense)}
          className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          aria-label="Edit expense"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          aria-label="Delete expense"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

