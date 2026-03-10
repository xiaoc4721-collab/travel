#!/bin/bash

echo "正在启动旅行记录APP服务器..."
echo ""
echo "请稍等..."

# 检查是否已安装Node.js
if ! command -v node &> /dev/null; then
    echo "错误: 未检测到Node.js"
    echo "请先安装Node.js: https://nodejs.org/"
    exit 1
fi

# 检查是否已安装npm
if ! command -v npm &> /dev/null; then
    echo "错误: 未检测到npm"
    echo "请确保Node.js正确安装"
    exit 1
fi

# 安装依赖（如果package.json存在）
if [ -f "package.json" ]; then
    echo "正在安装依赖包..."
    npm install
    if [ $? -ne 0 ]; then
        echo "警告: 依赖安装失败，尝试使用备用方案"
    fi
fi

echo ""
echo "启动本地服务器..."
echo "请在浏览器中访问: http://localhost:3000"
echo "按 Ctrl+C 停止服务器"
echo ""

# 尝试使用serve启动
if command -v serve &> /dev/null || npx serve &> /dev/null; then
    npx serve . --port 3000
else
    echo "serve未安装，尝试使用备用方案"
fi

# 如果serve失败，尝试Python
if [ $? -ne 0 ]; then
    echo ""
    echo "备用方案: 使用Python启动服务器"
    echo "请在浏览器中访问: http://localhost:8000"
    echo "按 Ctrl+C 停止服务器"
    echo ""

    if command -v python3 &> /dev/null; then
        python3 -m http.server 8000
    elif command -v python &> /dev/null; then
        python -m http.server 8000
    else
        echo "错误: 未检测到Python"
        echo "请安装Python或使用其他方法运行"
        exit 1
    fi
fi