---
sidebar_label: '2. Gazebo Fundamentals: Physics, Collisions, and Environments'
---

# 2. Gazebo Fundamentals: Physics, Collisions, and Environments

## Introduction to Gazebo Simulation

Gazebo is a powerful, open-source robotics simulator that provides high-fidelity physics simulation, realistic rendering, and convenient programmatic interfaces. It's widely used in robotics research and development for testing algorithms and training AI systems.

## Setting Up Your Gazebo Environment

Gazebo can be installed as part of the ROS 2 ecosystem or as a standalone application. Once installed, you can launch Gazebo with various pre-built environments or create custom ones.

To launch Gazebo with a default empty world:
```bash
gz sim
```

## Robot Models in Gazebo: URDF and SDF

### Importing and Spawning Models

Gazebo uses the Simulation Description Format (SDF) to describe robot models and environments. However, it can also import URDF models from ROS 2, making it easy to transition between simulation and real hardware.

To spawn a robot model in Gazebo:
1. Convert URDF to SDF if needed
2. Use Gazebo's model spawning mechanisms
3. Configure initial position and state

## Physics Engine Configuration

### Mass, Inertia, and Friction

Gazebo uses physics engines like ODE, Bullet, or DART to simulate realistic physics. Properly configuring physical properties is crucial:

- **Mass**: Weight of each link
- **Inertia**: Resistance to rotational motion
- **Friction**: Surface interaction properties

These properties significantly affect robot behavior in simulation.

## Collision Detection and Response

### Defining Collision Geometries

Collision geometries define how objects interact when they come into contact:

- Simple shapes (boxes, spheres, cylinders)
- Mesh-based collision models
- Convex hulls for complex shapes

### Visualizing Collisions

Gazebo provides tools to visualize collision detection, helping identify issues with model definitions and physics interactions.

## Building Virtual Worlds

### Adding Static Objects

Virtual worlds can contain various static objects:
- Buildings and structures
- Furniture and obstacles
- Terrain and landscapes
- Sensors and equipment

### Environmental Assets

Gazebo includes a model database with various pre-built environmental assets that can be easily added to simulation worlds.

## Introduction to Gazebo Plugins

Gazebo plugins extend the functionality of the simulator. Common plugins include:

- Sensor plugins (cameras, LiDAR, IMU)
- Controller plugins
- GUI plugins
- World plugins

Plugins allow for custom behavior and integration with external systems like ROS 2.

## Summary

In this chapter, we've explored the fundamentals of Gazebo simulation, including environment setup, robot model integration, physics configuration, and world building. Gazebo provides a robust platform for physics-based robotics simulation. In the next chapter, we'll explore Unity as an alternative tool for high-fidelity visualization and human-robot interaction.