---
sidebar_label: '5. Python Agents Controlling ROS Nodes'
---

# 5. Python Agents Controlling ROS Nodes

## Introduction: Programming Your Robot with Python

Python is one of the most popular languages for ROS 2 development due to its simplicity and the rich ecosystem of scientific libraries. In this chapter, we'll learn how to create ROS 2 nodes using Python.

## The `rclpy` Library Overview

`rclpy` is the Python client library for ROS 2. It provides the interface between Python code and the ROS 2 middleware, enabling Python nodes to communicate with other ROS 2 nodes.

## Creating Your First Python ROS 2 Node

### `Node` Initialization

To create a ROS 2 node in Python, inherit from the `Node` class:

```python
import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        super().__init__('my_node_name')
        # Node initialization code here

def main(args=None):
    rclpy.init(args=args)
    node = MyNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Implementing a Publisher Node

### Defining Message Types

Publishers send messages to topics:

```python
from std_msgs.msg import String

class PublisherNode(Node):
    def __init__(self):
        super().__init__('publisher_node')
        self.publisher = self.create_publisher(String, 'topic_name', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World'
        self.publisher.publish(msg)
```

## Implementing a Subscriber Node

### Callback Functions

Subscribers receive messages from topics:

```python
class SubscriberNode(Node):
    def __init__(self):
        super().__init__('subscriber_node')
        self.subscription = self.create_subscription(
            String,
            'topic_name',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: {msg.data}')
```

## Building a Service Server and Client

### Service Server

```python
from example_interfaces.srv import AddTwoInts

class ServiceServer(Node):
    def __init__(self):
        super().__init__('service_server')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response
```

### Service Client

```python
class ServiceClient(Node):
    def __init__(self):
        super().__init__('service_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')

    def send_request(self, a, b):
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available')
        request = AddTwoInts.Request()
        request.a = a
        request.b = b
        return self.cli.call_async(request)
```

## Developing an Action Server and Client

Actions provide long-running tasks with feedback:

```python
from example_interfaces.action import Fibonacci
from rclpy.action import ActionServer, ActionClient
from rclpy.executors import MultiThreadedExecutor

# Action Server
class FibonacciActionServer(Node):
    def __init__(self):
        super().__init__('fibonacci_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_callback)

    def execute_callback(self, goal_handle):
        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        for i in range(1, goal_handle.request.order):
            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])
            goal_handle.publish_feedback(feedback_msg)

        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        return result
```

## Integrating Python Nodes with Launch Files

Python nodes can be integrated into launch files:

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='my_package',
            executable='my_python_node',
            name='my_python_node',
            parameters=[{'param_name': 'param_value'}]
        )
    ])
```

## Summary

In this chapter, we've learned how to create Python-based ROS 2 nodes for publishing, subscribing, services, and actions. We've seen how to implement the `rclpy` library to create robust robot control logic. In the next chapter, we'll explore URDF, the Unified Robot Description Format, which is essential for describing robot structure.