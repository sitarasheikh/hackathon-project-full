# Detailed Specification: Module 1 - The Robotic Nervous System (ROS 2)

# Objective
Provide a complete mid-level specification for all chapters inside Module 1, bridging the high-level structure to final chapter content.

# Scope
Module 1 introduces students to the ROS 2 ecosystem, communication graph, humanoid structure files, Python-based robot control, and foundational skills required for later modules.

# Chapters

## 1. ROS 2 Architecture & Core Concepts

### Chapter Purpose
To introduce the fundamental architecture and core concepts of ROS 2, providing a foundational understanding for all subsequent ROS 2 related topics.

### Learning Outcomes
- Understand the high-level architecture of ROS 2.
- Differentiate between ROS 1 and ROS 2 key design philosophies.
- Identify the main components of a ROS 2 system (e.g., DDS, RMW).
- Explain the role of the `ros2` command-line interface (CLI).
- Describe the publish/subscribe communication model.

### Key Concepts
- Distributed Data Service (DDS)
- ROS Middleware Interface (RMW)
- Nodes and Nodelets (conceptual)
- ROS 2 Graph
- Quality of Service (QoS) policies
- `ros2` CLI commands (e.g., `ros2 run`, `ros2 topic list`)

### Required Prerequisites
- Basic understanding of Linux command-line operations.
- Familiarity with Python programming basics (variables, functions, classes).

### Real-world applications
- Understanding the communication backbone of autonomous vehicles.
- Designing robust multi-robot systems.
- Integrating diverse sensor and actuator hardware.

### What readers must be able to do after finishing the chapter
- Explain the core components and communication methods in a ROS 2 system.
- Use basic `ros2` CLI commands to interact with a running ROS 2 system.
- Describe the advantages of ROS 2's DDS-based architecture.

### Dependencies with other modules
- Foundation for all subsequent ROS 2 modules (Module 2, 3, 4, 6).

### Docusaurus-friendly structure
- Introduction to ROS 2
- Why ROS 2?
- ROS 2 Architecture Overview
  - DDS and RMW Explained
  - The ROS 2 Graph
- Basic `ros2` CLI Usage
- Communication Patterns (High-level)
- Summary and Next Steps

## 2. Nodes, Topics, Services, and Actions

### Chapter Purpose
To detail the primary communication primitives in ROS 2, enabling students to understand how different components of a robotic system interact.

### Learning Outcomes
- Define and distinguish between ROS 2 nodes, topics, services, and actions.
- Understand the purpose and usage of each communication primitive.
- Explain when to use topics versus services versus actions.
- Identify publishers and subscribers in a topic-based communication.
- Describe the request/response pattern for services.
- Outline the goal/feedback/result pattern for actions.

### Key Concepts
- Nodes: executable processes
- Topics: asynchronous, one-to-many communication
- Publishers and Subscribers
- Message types (`.msg`)
- Services: synchronous, request/response communication
- Service servers and clients
- Service types (`.srv`)
- Actions: long-running, goal-oriented communication with feedback
- Action servers and clients
- Action types (`.action`)

### Required Prerequisites
- Chapter 1: ROS 2 Architecture & Core Concepts.
- Basic Python programming.

### Real-world applications
- Controlling robot joints with actions.
- Receiving sensor data via topics.
- Requesting specific robot behaviors via services.

### What readers must be able to do after finishing the chapter
- Identify the appropriate ROS 2 communication primitive for a given task.
- Explain the data flow and interaction patterns of topics, services, and actions.
- Interpret the output of `ros2 topic info`, `ros2 service info`, `ros2 action info` commands.

### Dependencies with other modules
- Essential for understanding communication in Module 2 (Digital Twin), Module 3 (AI-Robot Brain), and Module 6 (Capstone).

### Docusaurus-friendly structure
- Introduction to ROS 2 Communication Primitives
- Nodes: The Workhorses of ROS 2
- Topics: Asynchronous Data Streaming
  - Publishers and Subscribers
  - Message Types
- Services: Synchronous Request/Response
  - Service Servers and Clients
  - Service Types
- Actions: Long-Running Tasks with Feedback
  - Action Servers and Clients
  - Action Types
- Choosing the Right Primitive
- Summary

## 3. ROS 2 Packages & Workspace Structure

### Chapter Purpose
To guide students through the organization of ROS 2 code into packages and the setup of a ROS 2 workspace, crucial for developing and managing robotics projects.

### Learning Outcomes
- Understand the concept of a ROS 2 package and its importance.
- Explain the structure of a `colcon` workspace.
- Create a new ROS 2 package using `ros2 pkg create`.
- Configure `package.xml` and `CMakeLists.txt` for a simple package.
- Build a ROS 2 workspace using `colcon build`.
- Source the ROS 2 environment to access installed packages.

### Key Concepts
- Packages: logical units of ROS 2 code
- `package.xml`: package manifest
- `CMakeLists.txt`: build configuration
- `colcon`: ROS 2 build system
- Workspace structure: `src`, `install`, `build`, `log` directories
- Overlaying workspaces
- Environment sourcing (`setup.bash`)

### Required Prerequisites
- Chapter 1: ROS 2 Architecture & Core Concepts.
- Basic Linux file system navigation.

### Real-world applications
- Organizing code for complex robot behaviors.
- Contributing to open-source ROS 2 projects.
- Managing dependencies in a multi-developer environment.

### What readers must be able to do after finishing the chapter
- Set up a functional ROS 2 workspace.
- Create a new ROS 2 package and add basic files.
- Successfully build and source a custom ROS 2 package.

### Dependencies with other modules
- Fundamental for all development in Module 2, 3, 4, and 6.

### Docusaurus-friendly structure
- Introduction: Organizing Your Robotics Code
- What is a ROS 2 Package?
  - `package.xml` Explained
  - `CMakeLists.txt` for ROS 2 (Overview)
- Understanding `colcon` Workspaces
  - Workspace Layout (`src`, `install`, `build`, `log`)
- Creating Your First ROS 2 Package
  - Using `ros2 pkg create`
- Building Your Workspace
  - `colcon build` Command
- Sourcing the Environment
  - `setup.bash` and Overlays
- Summary

## 4. Launch Files and Parameters

### Chapter Purpose
To teach students how to use launch files to start multiple ROS 2 nodes and manage parameters, simplifying complex system deployments.

### Learning Outcomes
- Understand the role of ROS 2 launch files.
- Create launch files using Python syntax.
- Launch multiple nodes with a single command.
- Define and manage parameters for ROS 2 nodes.
- Use `include` and `group` actions within launch files.
- Explain the concept of namespaces in ROS 2.

### Key Concepts
- Launch files (Python-based)
- `LaunchDescription`
- `Node` action
- `ExecuteProcess` action
- Parameters: static and dynamic
- `Parameter` action
- Namespaces
- `include` and `group` actions
- Remapping topics and services

### Required Prerequisites
- Chapter 2: Nodes, Topics, Services, and Actions.
- Chapter 3: ROS 2 Packages & Workspace Structure.
- Basic Python scripting.

### Real-world applications
- Deploying entire robot systems (e.g., navigation stack).
- Managing configuration for different robot models or environments.
- Orchestrating complex multi-node applications.

### What readers must be able to do after finishing the chapter
- Write a Python launch file to start multiple ROS 2 nodes.
- Configure node parameters via a launch file.
- Understand how to use namespaces and remapping for flexible deployments.

### Dependencies with other modules
- Critical for setting up simulations in Module 2, AI systems in Module 3, and the Capstone project in Module 6.

### Docusaurus-friendly structure
- Introduction to ROS 2 Launch System
- Why Use Launch Files?
- Python Launch Files: Structure and Syntax
- Launching Single and Multiple Nodes
  - The `Node` Action
  - `ExecuteProcess` for external commands
- Managing Node Parameters
  - Declaring and Using Parameters
- Advanced Launch File Concepts
  - Namespaces and Remapping
  - `Include` and `Group` Actions
- Summary

## 5. Python Agents Controlling ROS Nodes

### Chapter Purpose
To enable students to write Python code to create ROS 2 nodes, publish messages, subscribe to topics, and interact with services and actions, forming the basis of robot control logic.

### Learning Outcomes
- Write a simple ROS 2 publisher node in Python.
- Write a simple ROS 2 subscriber node in Python.
- Implement a ROS 2 service server and client in Python.
- Implement a ROS 2 action server and client in Python.
- Understand the structure of a ROS 2 Python node.
- Utilize `rclpy` library for ROS 2 development.

### Key Concepts
- `rclpy` library
- `Node` class
- `Publisher` and `Subscriber` interfaces
- `Service` and `Client` interfaces
- `ActionServer` and `ActionClient` interfaces
- Message callbacks
- Spin loops (`rclpy.spin`, `rclpy.spin_once`)
- Python entry points for ROS 2 executables

### Required Prerequisites
- Chapter 2: Nodes, Topics, Services, and Actions.
- Chapter 3: ROS 2 Packages & Workspace Structure.
- Chapter 4: Launch Files and Parameters.
- Solid understanding of Python programming.

### Real-world applications
- Developing custom robot behaviors.
- Interfacing with robot hardware drivers.
- Implementing high-level AI decision-making logic.

### What readers must be able to do after finishing the chapter
- Create a Python-based ROS 2 node capable of publishing and subscribing to topics.
- Implement basic service and action interactions in Python.
- Integrate their Python nodes into a ROS 2 launch file.

### Dependencies with other modules
- Directly applicable to Python-based control in Module 2 (Digital Twin), Module 3 (AI-Robot Brain), Module 4 (VLA), and Module 6 (Capstone).

### Docusaurus-friendly structure
- Introduction: Programming Your Robot with Python
- The `rclpy` Library Overview
- Creating Your First Python ROS 2 Node
  - `Node` Initialization
- Implementing a Publisher Node
  - Defining Message Types
- Implementing a Subscriber Node
  - Callback Functions
- Building a Service Server and Client
- Developing an Action Server and Client
- Integrating Python Nodes with Launch Files
- Summary

## 6. Humanoid URDF Basics

### Chapter Purpose
To introduce students to the Unified Robot Description Format (URDF) for describing the physical structure of a humanoid robot, essential for simulation and visualization.

### Learning Outcomes
- Understand the purpose and structure of URDF files.
- Define `link` and `joint` elements in URDF.
- Describe different types of joints (e.g., revolute, fixed, prismatic).
- Visualize a simple URDF model in RViz.
- Explain the concept of a robot kinematics chain.
- Use Xacro for modular URDF definitions (brief intro).

### Key Concepts
- URDF: Unified Robot Description Format
- `link`: rigid body of the robot
- `joint`: connection between two links
- Joint types (fixed, revolute, prismatic, continuous)
- Coordinate frames
- Kinematics (forward and inverse - conceptual)
- RViz: 3D visualization tool
- `robot_state_publisher` and `joint_state_publisher`
- Xacro (XML Macros for URDF)

### Required Prerequisites
- Chapter 1: ROS 2 Architecture & Core Concepts.
- Basic understanding of XML structure.

### Real-world applications
- Modeling custom robot designs for simulation.
- Integrating with robot visualization tools.
- Preparing robot models for motion planning and control.

### What readers must be able to do after finishing the chapter
- Understand the basic components of a URDF file.
- Interpret a simple humanoid URDF file.
- Visualize a given URDF model in RViz.

### Dependencies with other modules
- Crucial for understanding robot models in Module 2 (Digital Twin) and Module 3 (AI-Robot Brain) simulations, and for the Capstone project in Module 6.

### Docusaurus-friendly structure
- Introduction to Robot Description Files
- What is URDF?
- URDF Structure: Links and Joints
  - Defining `link` Elements
  - Defining `joint` Elements
  - Joint Types Explained
- Visualizing Your Robot: RViz
  - `robot_state_publisher` and `joint_state_publisher`
- Introduction to Xacro (Modular URDF)
- Summary