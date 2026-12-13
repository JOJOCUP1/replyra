import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/todos');
      setTodos(response.data.todos);
    } catch (error) {
      toast.error('Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    try {
      if (editingTodo) {
        // Update existing todo
        await axios.put(`http://localhost:5000/api/todos/${editingTodo.id}`, formData);
        toast.success('Todo updated successfully');
      } else {
        // Create new todo
        await axios.post('http://localhost:5000/api/todos', formData);
        toast.success('Todo created successfully');
      }
      
      setFormData({ title: '', description: '', priority: 'medium' });
      setShowAddForm(false);
      setEditingTodo(null);
      fetchTodos();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save todo');
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setFormData({
      title: todo.title,
      description: todo.description,
      priority: todo.priority
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      toast.success('Todo deleted successfully');
      fetchTodos();
    } catch (error) {
      toast.error('Failed to delete todo');
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await axios.put(`http://localhost:5000/api/todos/${todo.id}`, {
        ...todo,
        completed: !todo.completed
      });
      fetchTodos();
    } catch (error) {
      toast.error('Failed to update todo');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading todos...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>My Todos</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          style={styles.addButton}
        >
          {showAddForm ? 'Cancel' : '+ Add Todo'}
        </button>
      </div>

      {showAddForm && (
        <div style={styles.formContainer}>
          <h3 style={styles.formTitle}>
            {editingTodo ? 'Edit Todo' : 'Add New Todo'}
          </h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                style={styles.input}
                placeholder="Enter todo title"
                required
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                style={styles.textarea}
                placeholder="Enter todo description"
                rows={3}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                style={styles.select}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.saveButton}>
                {editingTodo ? 'Update' : 'Save'}
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setShowAddForm(false);
                  setEditingTodo(null);
                  setFormData({ title: '', description: '', priority: 'medium' });
                }}
                style={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={styles.todosContainer}>
        {todos.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No todos yet. Create your first todo!</p>
          </div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo.id} 
              style={{
                ...styles.todoItem,
                opacity: todo.completed ? 0.6 : 1,
                textDecoration: todo.completed ? 'line-through' : 'none'
              }}
            >
              <div style={styles.todoContent}>
                <div style={styles.todoHeader}>
                  <h4 style={styles.todoTitle}>{todo.title}</h4>
                  <div style={styles.todoMeta}>
                    <span 
                      style={{
                        ...styles.priorityBadge,
                        backgroundColor: getPriorityColor(todo.priority)
                      }}
                    >
                      {todo.priority}
                    </span>
                    <span style={styles.date}>
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                {todo.description && (
                  <p style={styles.todoDescription}>{todo.description}</p>
                )}
              </div>
              
              <div style={styles.todoActions}>
                <button
                  onClick={() => handleToggleComplete(todo)}
                  style={{
                    ...styles.actionButton,
                    backgroundColor: todo.completed ? '#28a745' : '#6c757d'
                  }}
                >
                  {todo.completed ? '✓' : '○'}
                </button>
                <button
                  onClick={() => handleEdit(todo)}
                  style={{...styles.actionButton, backgroundColor: '#007bff'}}
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  style={{...styles.actionButton, backgroundColor: '#dc3545'}}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    margin: 0
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500'
  },
  formContainer: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px',
    border: '1px solid #dee2e6'
  },
  formTitle: {
    margin: '0 0 20px 0',
    color: '#333',
    fontSize: '20px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#555'
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px'
  },
  textarea: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
    resize: 'vertical'
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px'
  },
  saveButton: {
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  cancelButton: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  todosContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  todoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e9ecef'
  },
  todoContent: {
    flex: 1
  },
  todoHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  todoTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '600',
    color: '#333'
  },
  todoMeta: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center'
  },
  priorityBadge: {
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '500',
    color: 'white',
    textTransform: 'uppercase'
  },
  date: {
    fontSize: '12px',
    color: '#666'
  },
  todoDescription: {
    margin: 0,
    color: '#666',
    fontSize: '14px',
    lineHeight: '1.4'
  },
  todoActions: {
    display: 'flex',
    gap: '5px',
    marginLeft: '15px'
  },
  actionButton: {
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    color: 'white'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#666'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666'
  }
};

export default TodoList;
