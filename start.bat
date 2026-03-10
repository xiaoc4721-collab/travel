@echo off
echo 正在启动旅行记录APP服务器...
echo.
echo 请稍等，正在安装依赖...

REM 检查是否已安装Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js
    echo 请先安装Node.js: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查是否已安装npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo 错误: 未检测到npm
    echo 请确保Node.js正确安装
    pause
    exit /b 1
)

REM 安装依赖（如果package.json存在）
if exist package.json (
    echo 正在安装依赖包...
    npm install
    if %errorlevel% neq 0 (
        echo 警告: 依赖安装失败，尝试使用备用方案
    )
)

echo.
echo 启动本地服务器...
echo 请在浏览器中访问: http://localhost:3000
echo 按 Ctrl+C 停止服务器
echo.

REM 尝试使用serve启动
serve . --port 3000

if %errorlevel% neq 0 (
    echo.
    echo 备用方案: 使用Python启动服务器
    echo 请在浏览器中访问: http://localhost:8000
    echo 按 Ctrl+C 停止服务器
    echo.
    python -m http.server 8000
)

pause