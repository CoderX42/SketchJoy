#!/bin/bash
# 启动趣贴 SketchJoy v5 本地开发服务器
cd "$(dirname "$0")"
echo "🚀 启动趣贴 v5 开发服务器..."
echo "📱 访问地址: http://localhost:5173"
echo "📌 按 Ctrl+C 停止服务器"
echo ""
python3 -m http.server 5173