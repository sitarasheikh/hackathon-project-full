---
sidebar_label: '6. Humanoid URDF Basics'
---

# 6. Humanoid URDF Basics

## Introduction to Robot Description Files

Robots in ROS 2 are described using the Unified Robot Description Format (URDF), an XML-based format that defines the physical and kinematic properties of a robot.

## What is URDF?

URDF (Unified Robot Description Format) is an XML format that describes robot models in terms of:

- Physical structure (links)
- Kinematic structure (joints)
- Visual and collision properties
- Inertial properties

## URDF Structure: Links and Joints

### Defining `link` Elements

Links represent rigid bodies in the robot:

```xml
<link name="link_name">
  <visual>
    <geometry>
      <box size="1 1 1"/>
    </geometry>
  </visual>
  <collision>
    <geometry>
      <box size="1 1 1"/>
    </geometry>
  </collision>
  <inertial>
    <mass value="1"/>
    <inertia ixx="1" ixy="0" ixz="0" iyy="1" iyz="0" izz="1"/>
  </inertial>
</link>
```

### Defining `joint` Elements

Joints connect links together:

```xml
<joint name="joint_name" type="revolute">
  <parent link="parent_link"/>
  <child link="child_link"/>
  <origin xyz="0 0 1" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>
  <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
</joint>
```

### Joint Types Explained

- Fixed: Rigid connection between links
- Revolute: Rotational joint with limited range
- Continuous: Rotational joint without limits
- Prismatic: Linear sliding joint

## Visualizing Your Robot: RViz

### `robot_state_publisher` and `joint_state_publisher`

To visualize a robot in RViz, you need:

- `robot_state_publisher`: Publishes the robot's joint states as transforms
- `joint_state_publisher`: Publishes joint states (for visualization)

## Introduction to Xacro (Modular URDF)

Xacro (XML Macros) allows you to create more maintainable URDF files:

```xml
<?xml version="1.0"?>
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="my_robot">
  <xacro:property name="wheel_radius" value="0.1" />
  <xacro:macro name="wheel" params="prefix">
    <link name="${prefix}_wheel">
      <visual>
        <geometry>
          <sphere radius="${wheel_radius}"/>
        </geometry>
      </visual>
    </link>
  </xacro:macro>

  <xacro:wheel prefix="front"/>
  <xacro:wheel prefix="rear"/>
</robot>
```

## Summary

In this chapter, we've explored the fundamentals of URDF, the Unified Robot Description Format. We've learned how to define links and joints, understand different joint types, and visualize robot models in RViz. URDF is crucial for robot simulation and visualization, which we'll explore further in the next module on digital twins.

With this, we've completed Module 1: The Robotic Nervous System (ROS 2), which provides the foundational knowledge for working with ROS 2 in humanoid robotics.