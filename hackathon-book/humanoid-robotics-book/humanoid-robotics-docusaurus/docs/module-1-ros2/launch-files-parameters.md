---
sidebar_label: '4. Launch Files and Parameters'
---

# 4. Launch Files and Parameters

## Introduction to ROS 2 Launch System

Launch files allow you to start multiple ROS 2 nodes and configure parameters with a single command, simplifying the deployment of complex robotic systems.

## Why Use Launch Files?

Managing complex robot systems with many nodes can be cumbersome when starting them individually. Launch files solve this by:

- Starting multiple nodes simultaneously
- Configuring parameters for nodes
- Organizing system startup in a reproducible way
- Enabling different configurations for different scenarios

## Python Launch Files: Structure and Syntax

ROS 2 uses Python-based launch files that provide flexibility and power. A basic launch file includes:

- A `LaunchDescription` that contains all the actions to be executed
- Various action types (Node, ExecuteProcess, etc.)
- Parameter definitions and configurations

## Launching Single and Multiple Nodes

### The `Node` Action

The `Node` action defines a ROS 2 node to be launched:

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='my_package',
            executable='my_node',
            name='my_node_name',
            parameters=[{'param_name': 'param_value'}]
        )
    ])
```

### `ExecuteProcess` for external commands

For non-ROS executables, use `ExecuteProcess`:

```python
from launch.actions import ExecuteProcess

ExecuteProcess(
    cmd=['some_executable', 'arg1', 'arg2'],
    output='screen'
)
```

## Managing Node Parameters

### Declaring and Using Parameters

Launch files can set parameters for nodes:

```python
Node(
    package='my_package',
    executable='my_node',
    parameters=[
        {'param1': 'value1'},
        '/path/to/params.yaml'
    ]
)
```

## Advanced Launch File Concepts

### Namespaces and Remapping

Namespaces help organize nodes and their topics/services:

```python
Node(
    package='my_package',
    executable='my_node',
    namespace='robot1'
)
```

Remapping allows changing topic/service names:

```python
Node(
    package='my_package',
    executable='my_node',
    remappings=[('original_topic', 'new_topic')]
)
```

### `Include` and `Group` Actions

- `IncludeLaunchDescription`: Include other launch files
- `GroupAction`: Group nodes with common settings (namespace, condition, etc.)

## Summary

In this chapter, we've explored ROS 2 launch files and parameters, which are essential for managing complex robotic systems. We've learned how to create Python-based launch files, configure parameters, and use advanced features like namespaces and remapping. In the next chapter, we'll learn how to write Python agents that control ROS nodes.