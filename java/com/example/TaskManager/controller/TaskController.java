
package com.example.TaskManager.controller;

import com.example.TaskManager.model.Task;
import com.example.TaskManager.service.TaskService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // GET: Get all tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // POST: Add new task
    @PostMapping
    public ResponseEntity<?> addTask(@RequestBody Map<String, String> request) {

        String title = request.get("title");

        if (title == null || title.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Task title cannot be blank"));
        }

        Task task = taskService.addTask(title);

        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }

    // PATCH: Update task completion
    @PatchMapping("/{id}")
    public ResponseEntity<?> updateTask(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> request) {

        Boolean completed = request.get("completed");

        if (completed == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Completed status is required"));
        }

        Task task = taskService.updateTask(id, completed);

        if (task == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Task not found"));
        }

        return ResponseEntity.ok(task);
    }

    // DELETE: Delete task
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {

        boolean deleted = taskService.deleteTask(id);

        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Task not found"));
        }

        return ResponseEntity.noContent().build();
    }
}

