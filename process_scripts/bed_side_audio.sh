#!/bin/bash

exec ros2 launch sounddevice_bringup bringup.launch.py ns:=bed_side_audio device:=5
