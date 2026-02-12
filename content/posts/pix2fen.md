---
title: pix2fen
date: 2026-02-10
tags: [chess]
links: [https://github.com/brtmax/pix2fen]
summary: "CNN to perform OCR for Chessboard -> FEN"
---
[Link to repo](https://github.com/brtmax/pix2fen)
> WIP

This mainly solves a problem I had when reading chess books and wanting to replay the puzzles myself. I had to open some board editor, drag & drop the pieces to get the board state I wanted which took some time. Most of these books don't have a public FEN list since they are under copyright as well. 

There's [pix2tex](https://github.com/lukas-blecher/LaTeX-OCR) to extract latex code from screenshots of equations, which I use daily. I thought I could create something similar using a small CNN to perform detection on a chessboard. 

I applied some simple computer vision algorithms to crop a screenshot to the chessboard. The checkerboard detection was something I'd done already calibrating cameras for robots and cars, and these algorithms are not very complicated and well known, which makes the tool robust to "cluttered" screenshots. The board is split up into 64 cells, and inference is then done once per cell. This allows for a much smaller model than running it on the whole board, makes training easier and allows for much faster execution. I'm going to write this up in detail soon, but it's very simple at the end. The model uploaded currently is more or less a placeholder (but still enough), since I am still tweaking the one I actually want to use.

<img src="/images/pix2fen/pix2fen.jpg" alt="Demo workflow." width="350" style="float: right; margin: 0 0 1em 1em; border-radius: 8px;">

The whole project is still a WIP, but it's working currently and I'm fixing things as I am going along and using it. Obvious next steps are cleanup, speedup, and finding a better solution to this python dependency hell. Main bottleneck for speed right now is not having some Python daemon running to keep things loaded, that's what I'll be implementing next.
