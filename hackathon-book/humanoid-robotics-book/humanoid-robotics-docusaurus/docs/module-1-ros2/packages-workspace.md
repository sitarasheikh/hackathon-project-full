---
sidebar_label: '3. ROS 2 Packages & Workspace Structure'
---

# 3. ROS 2 Packages & Workspace Structure

## Introduction: Organizing Your Robotics Code

ROS 2 organizes code into packages, which are logical units that contain related functionality. Understanding how to structure and manage packages is essential for developing and maintaining robotics projects.

## What is a ROS 2 Package?

A ROS 2 package is a reusable, shareable unit of ROS functionality that contains:

- Source code (C++, Python, etc.)
- Launch files
- Configuration files
- Documentation
- Dependencies

### `package.xml` Explained

The `package.xml` file contains metadata about the package, including its name, version, maintainers, license, and dependencies. This file is essential for the build system and package management.

### `CMakeLists.txt` for ROS 2 (Overview)

The `CMakeLists.txt` file contains the build instructions for C++ packages. It defines how the source code should be compiled and linked.

## Understanding `colcon` Workspaces

A ROS 2 workspace is a directory that contains multiple packages and their build artifacts. The typical workspace structure includes:

- `src/`: Source code for packages
- `build/`: Build artifacts
- `install/`: Installation directory where executables and libraries are placed
- `log/`: Build logs

### Workspace Layout (`src`, `install`, `build`, `log`)

The workspace layout keeps source code separate from build artifacts, allowing for clean builds and easy management of multiple packages.

## Creating Your First ROS 2 Package

### Using `ros2 pkg create`

The `ros2 pkg create` command creates a new package with the necessary structure and files:

```bash
ros2 pkg create --build-type ament_python my_robot_package
```

This creates a package with the proper structure for Python-based ROS 2 nodes.

## Building Your Workspace

### `colcon build` Command

The `colcon build` command compiles all packages in the workspace:

```bash
colcon build
```

This command builds all packages in the `src/` directory and places artifacts in the `build/` and `install/` directories.

## Sourcing the Environment

### `setup.bash` and Overlays

After building, you need to source the workspace to make the packages available:

```bash
source install/setup.bash
```

This adds the workspace to your ROS 2 environment, allowing you to run nodes and use the packages.

## Summary

In this chapter, we've learned how to organize ROS 2 code into packages and workspaces. We've covered the structure of packages, how to create them, and how to build and source workspaces. In the next chapter, we'll explore launch files and parameters for managing complex robot systems.