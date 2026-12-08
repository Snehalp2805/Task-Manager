
package com.example.TaskManager.service;

import com.example.TaskManager.model.Task;
import org.springframework.stereotype.Service;

import java.util.*;
import java.io.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class TaskService {

    private final List<Task> tasks = new ArrayList<>();
    private final ObjectMapper mapper = new ObjectMapper();

    private final File file = new File("tasks.json");

    private long nextId = 1;

    public TaskService() {
        loadTasks();
    }

    private void loadTasks() {
        try {
            if (file.exists()) {
                List<Task> saved = mapper.readValue(
                    file, new TypeReference<List<Task>>() {}
                );

                tasks.addAll(saved);

                nextId = tasks.stream()
                    .mapToLong(Task::getId)
                    .max()
                    .orElse(0) + 1;
            }
        } catch (IOException e) {
            throw new RuntimeException("Unable to load tasks", e);
        }
    }

    private void saveTasks() {
        try {
            mapper.writerWithDefaultPrettyPrinter()
                .writeValue(file, tasks);
        } catch (IOException e) {
            throw new RuntimeException("Unable to save tasks", e);
        }
    }

    public List<Task> getAllTasks() {
        return new ArrayList<>(tasks);
    }

    public Task addTask(String title) {
        Task task = new Task(nextId++, title.trim(), false);
        tasks.add(task);
        saveTasks();
        return task;
    }

    public Task updateTask(Long id, Boolean completed) {
        for (Task task : tasks) {
            if (task.getId().equals(id)) {
                task.setCompleted(completed);
                saveTasks();
                return task;
            }
        }
        return null;
    }

    public boolean deleteTask(Long id) {
        boolean removed = tasks.removeIf(
            task -> task.getId().equals(id)
        );

        if (removed) {
            saveTasks();
        }

        return removed;
    }
}
