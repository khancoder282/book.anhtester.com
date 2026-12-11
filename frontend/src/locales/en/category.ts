export const category = {
  title: 'Category Management',
  subtitle: 'Book categories shown as filters on the Book page.',
  newCategory: 'New category',
  searchPlaceholder: 'Search category...',
  summary: '{count} categories · {links} book links',
  summary_one: '{count} category · {links} book links',
  summaryFiltered: '{shown} of {count} categories · {links} of {totalLinks} book links',
  columns: {
    name: 'Name',
    status: 'Status',
    books: 'Books',
  },
  status: {
    active: 'On',
    inactive: 'Off',
  },
  viewBooks: 'View {count} books in "{name}"',
  viewBooks_one: 'View {count} book in "{name}"',
  statusToggle: 'Turn status of "{name}" on/off',
  statusHint: 'Inactive categories are hidden from the Book page tabs and the book form.',
  statusChanged: 'Category "{name}" is now {status}.',
  form: {
    name: 'Category name',
    newName: 'New name',
    renameTitle: 'Rename category "{name}"',
  },
  validation: {
    required: 'Category name is required',
    maxLength: 'Maximum {max} characters',
    noSlash: 'Category name cannot contain "/"',
    noChange: 'New name must be different',
    exists: 'Category already exists',
  },
  deleteConfirm: 'Confirm you want to delete category "{name}".',
  deleteWarning:
    '{count} books will no longer belong to this category. The books themselves are not deleted.',
  deleteWarning_one:
    '{count} book will no longer belong to this category. The book itself is not deleted.',
};
