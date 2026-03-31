import React from 'react';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Switch,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type Task = {
  id: string;
  title: string;
  status: 'due' | 'done';
};

export default function App() {
  const [title, setTitle] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    const newTask: Task = {
      id: (Math.floor(Math.random() * 1000) + 1).toString(),
      title: title,
      status: 'due',
    };
    const newTasks = tasks.concat([newTask]);
    setTasks(newTasks);
    setTitle('');
  };

  const toggleStatus = (id: string) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        if (task.status === 'due') {
          const updatedTask: Task = { id: task.id, title: task.title, status: 'done' };
          return updatedTask;
        } else {
          const updatedTask: Task = { id: task.id, title: task.title, status: 'due' };
          return updatedTask;
        }
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const deleteTask = (id: string) => {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    setTasks(remainingTasks);
  };

  const renderItem = (info: any) => {
    const item = info.item;
    let cardStyle;
    if (item.status === 'done') {
      cardStyle = styles.cardDone;
    } else {
      cardStyle = styles.cardDue;
    }
    return (
      <View style={[styles.card, cardStyle]}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <View style={styles.cardActions}>
          <Switch
            value={item.status === 'done'}
            onValueChange={() => toggleStatus(item.id)}
            thumbColor='#fff'
          />
          <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
            <Text style={styles.deleteIcon}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  let addBtnStyle;
  let isDisabled;
  if (title === '') {
    addBtnStyle = [styles.addBtn, styles.addBtnDisabled];
    isDisabled = true;
  } else {
    addBtnStyle = styles.addBtn;
    isDisabled = false;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>ToDo App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
      />

      <TouchableOpacity
        style={addBtnStyle}
        onPress={addTask}
        disabled={isDisabled}
      >
        <Text style={styles.addBtnText}>ADD TASK</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  addBtn: {
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  addBtnDisabled: {
    backgroundColor: '#aaa',
  },
  addBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardDone: {
    backgroundColor: '#b2f0c5',
  },
  cardDue: {
    backgroundColor: '#ffd6d6',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 20,
  },
});