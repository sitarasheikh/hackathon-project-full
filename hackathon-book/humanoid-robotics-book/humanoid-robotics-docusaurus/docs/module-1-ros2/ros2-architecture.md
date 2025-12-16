---
sidebar_label: '1. ROS 2 Architecture & Core Concepts'
---

# 1. ROS 2 Architecture & Core Concepts

## Introduction to ROS 2

Robot Operating System 2 (ROS 2) is a flexible framework for writing robot software. It's a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

## Why ROS 2?

ROS 2 was developed to address the limitations of the original ROS (ROS 1) and to provide a more robust, scalable, and production-ready framework for robotics development. Key improvements include:

- Better support for real-time systems
- Improved security features
- Enhanced multi-robot systems support
- Better cross-platform compatibility
- More reliable communication protocols

## ROS 2 Architecture Overview

### DDS and RMW Explained

ROS 2 uses Data Distribution Service (DDS) as its communication middleware. DDS provides a standardized interface for real-time data exchange between distributed systems.

The ROS Middleware (RMW) layer abstracts the underlying DDS implementation, allowing ROS 2 to work with different DDS vendors while maintaining a consistent API.

### The ROS 2 Graph

The ROS 2 graph represents the network of nodes and their communication relationships. Nodes can be discovered dynamically, and the graph can change as nodes join or leave the system.

## Basic `ros2` CLI Usage

The `ros2` command-line interface provides tools for interacting with the ROS 2 system:

- `ros2 node list` - List active nodes
- `ros2 topic list` - List active topics
- `ros2 service list` - List available services
- `ros2 action list` - List available actions

## Communication Patterns (High-level)

ROS 2 supports several communication patterns:

- **Publish/Subscribe**: Asynchronous, one-to-many communication
- **Services**: Synchronous request/response communication
- **Actions**: Long-running tasks with feedback and goal management

## Summary and Next Steps

In this chapter, we've introduced the fundamental architecture and core concepts of ROS 2. Understanding these concepts is essential for all subsequent work with ROS 2. In the next chapter, we'll dive deeper into the primary communication primitives: nodes, topics, services, and actions.