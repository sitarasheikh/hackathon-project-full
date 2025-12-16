---
sidebar_label: '2. Nodes, Topics, Services, and Actions'
---

# 2. Nodes, Topics, Services, and Actions

## Introduction to ROS 2 Communication Primitives

In ROS 2, different components of a robotic system interact through well-defined communication primitives. Understanding these primitives is crucial for designing effective robotic systems.

## Nodes: The Workhorses of ROS 2

Nodes are the fundamental units of computation in ROS 2. Each node is an executable process that performs specific tasks. Nodes can be written in different programming languages (C++, Python, etc.) and can communicate with each other through the ROS 2 middleware.

## Topics: Asynchronous Data Streaming

Topics enable asynchronous, one-to-many communication in ROS 2. Publishers send data to topics, and subscribers receive data from topics. This decouples publishers and subscribers in time and space.

### Publishers and Subscribers

- Publishers send messages to a topic
- Subscribers receive messages from a topic
- Multiple publishers and subscribers can exist for the same topic

### Message Types

Each topic has a specific message type that defines the structure of the data being transmitted. Common message types include sensor data, robot states, and control commands.

## Services: Synchronous Request/Response

Services provide synchronous, request/response communication. A client sends a request to a service server, and the server responds with a result.

### Service Servers and Clients

- Service servers wait for and process requests
- Service clients send requests and wait for responses
- Services are typically used for operations that have a clear start and end

## Actions: Long-Running Tasks with Feedback

Actions are designed for long-running tasks that require feedback during execution. They support goal, feedback, and result patterns.

### Action Servers and Clients

- Action servers execute long-running goals
- Action clients can send goals, receive feedback, and get results
- Clients can also cancel goals or request status

## Choosing the Right Primitive

- Use **topics** for continuous data streams (sensor data, robot states)
- Use **services** for discrete operations with clear input/output (changing parameters, simple computations)
- Use **actions** for complex, long-running operations (navigation, manipulation tasks)

## Summary

In this chapter, we've explored the primary communication primitives in ROS 2: nodes, topics, services, and actions. Understanding when and how to use each primitive is essential for effective robotic system design. In the next chapter, we'll learn how to organize ROS 2 code into packages and workspaces.