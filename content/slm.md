---
title: Small Language Models
date: 2025-11-20
tags: []
links: []
---
This is part of a series about trying to set up a Small Language  Model locally on inferior hardware.

Check PSU 
Check Motherboard, Case dimensions, airflow

Check if PCI lane limitations are an issue PCIe lane limitations aren’t an issue

The first slot runs at PCIe 4.0 x16

The second slot runs at PCIe 4.0 x4
For LLM workloads (LLAMA.cpp, GPTQ, ExLlamaV2, TensorRT-LLM, etc.), this is completely fine.
LLM inference uses:

Mostly compute on the GPU itself

Occasional transfers over PCIe that are usually small

No need for inter-GPU bandwidth unless you try multi-GPU tensor parallelism (which you aren’t)

Mixed CUDA versions? Always a plessure to install NVIDIA drivers on Linux, looking forward. 


Also 
What will work perfectly

Running different models on each GPU

Running quantized 7B / 13B models

Running a model on one GPU and offloading layers to CPU RAM (if needed)

Using 4060 Ti for compute and 1070 for something lighter (text embedding, smaller models, or just extra experimentation)


second slot has slower bandwidth
