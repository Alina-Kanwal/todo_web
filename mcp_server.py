"""
MCP (Model Context Protocol) Server for the Todo Application
This server allows AI models to interact with the Todo application.
"""

import asyncio
from mcp.server import Server
from mcp.types import CallToolResult, TextContent
import json
import subprocess
import os

# Create an MCP server instance
server = Server("todo-app-mcp")

# In-memory storage for demonstration purposes
# In a real application, this would connect to the actual backend
tasks = []
users = []

@server.handler("tasks/get")
async def get_tasks_handler():
    """Retrieve all tasks for the authenticated user."""
    # In a real implementation, this would call the backend API
    # For demo purposes, we'll return the in-memory tasks
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps(tasks)
        )]
    )

@server.handler("tasks/create")
async def create_task_handler(params):
    """Create a new task."""
    # Extract parameters
    title = params.get("title", "")
    description = params.get("description", "")
    
    if not title:
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": "Title is required"})
            )]
        )
    
    # Create new task
    new_task = {
        "id": len(tasks) + 1,
        "title": title,
        "description": description,
        "completed": False,
        "user_id": "demo_user"
    }
    
    tasks.append(new_task)
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps(new_task)
        )]
    )

@server.handler("tasks/update")
async def update_task_handler(params):
    """Update an existing task."""
    task_id = params.get("id")
    title = params.get("title")
    description = params.get("description")
    completed = params.get("completed")
    
    # Find the task
    task = next((t for t in tasks if t["id"] == task_id), None)
    
    if not task:
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": f"Task with id {task_id} not found"})
            )]
        )
    
    # Update the task
    if title is not None:
        task["title"] = title
    if description is not None:
        task["description"] = description
    if completed is not None:
        task["completed"] = completed
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps(task)
        )]
    )

@server.handler("tasks/delete")
async def delete_task_handler(params):
    """Delete a task."""
    task_id = params.get("id")
    
    # Find the task
    task_index = next((i for i, t in enumerate(tasks) if t["id"] == task_id), -1)
    
    if task_index == -1:
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": f"Task with id {task_id} not found"})
            )]
        )
    
    # Remove the task
    deleted_task = tasks.pop(task_index)
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps(deleted_task)
        )]
    )

@server.handler("tasks/toggle_completion")
async def toggle_task_completion_handler(params):
    """Toggle the completion status of a task."""
    task_id = params.get("id")
    
    # Find the task
    task = next((t for t in tasks if t["id"] == task_id), None)
    
    if not task:
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": f"Task with id {task_id} not found"})
            )]
        )
    
    # Toggle completion
    task["completed"] = not task["completed"]
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps(task)
        )]
    )

@server.handler("users/login")
async def login_user_handler(params):
    """Authenticate a user."""
    email = params.get("email")
    password = params.get("password")
    
    # Find the user
    user = next((u for u in users if u["email"] == email), None)
    
    if not user or user["password"] != password:  # Insecure demo implementation
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": "Invalid credentials"})
            )]
        )
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps({"success": True, "user": {"id": user["id"], "email": user["email"]}})
        )]
    )

@server.handler("users/register")
async def register_user_handler(params):
    """Register a new user."""
    email = params.get("email")
    password = params.get("password")
    name = params.get("name", "")
    
    # Check if user already exists
    if any(u["email"] == email for u in users):
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": "User with this email already exists"})
            )]
        )
    
    # Create new user
    new_user = {
        "id": len(users) + 1,
        "email": email,
        "name": name,
        "password": password  # Insecure demo implementation
    }
    
    users.append(new_user)
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps({"success": True, "user": {"id": new_user["id"], "email": new_user["email"]}})
        )]
    )

@server.handler("users/profile")
async def get_user_profile_handler(params):
    """Retrieve user profile information."""
    user_id = params.get("user_id")
    
    # Find the user
    user = next((u for u in users if u["id"] == user_id), None)
    
    if not user:
        return CallToolResult(
            content=[TextContent(
                type="text",
                text=json.dumps({"error": f"User with id {user_id} not found"})
            )]
        )
    
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps({"id": user["id"], "email": user["email"], "name": user["name"]})
        )]
    )

# Health check endpoint
@server.handler("health")
async def health_check_handler():
    """Check the health of the MCP server."""
    return CallToolResult(
        content=[TextContent(
            type="text",
            text=json.dumps({"status": "healthy", "service": "todo-app-mcp"})
        )]
    )

if __name__ == "__main__":
    # Start the server
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "--debug":
        import logging
        logging.basicConfig(level=logging.DEBUG)
    
    # Run the server
    server.run()