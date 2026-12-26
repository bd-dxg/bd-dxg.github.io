---
title: Rust 安装与镜像源配置
description: 记录 Rust 安装流程，包括版本检查、国内镜像源配置和第一个程序的编译运行
---

# Rust 安装与镜像源配置 {#rust-install}
这次安装的版本是2026年12月26日,最新版本是 1.101.0

rust官网现在已经支持简体中文, 这非常的Nice

安装地址: https://rust-lang.org/zh-CN/learn/get-started/

默认已经安装好msvc环境,不在赘述

## 注意事项 {#notes}

1. 检查rust版本
    ```pwsh 
    ➜ rustc -V
    rustc 1.101.0 (4fe83d837 2026-12-22)
    ➜ cargo -V
    cargo 1.101.0 (6b5fa4792 2026-12-16)
    ```
2. 使用镜像源提速, 没有这个文件就新建一个
    ```toml [~\.cargo\config.toml]
    [source.crates-io]
    replace-with = 'rsproxy-sparse'

    [source.rsproxy-sparse]
    registry = "sparse+https://rsproxy.cn/index/"
    ```
3. 配置rustup镜像源,这里以pwsh7配置为例,如果你是powershell5,请自行更换配置文件
    ```pwsh [~\Documents\PowerShell\Microsoft.PowerShell_profile.ps1]
    # 配置rustup加速镜像
    $env:RUSTUP_DIST_SERVER="https://rsproxy.cn"
    $env:RUSTUP_UPDATE_ROOT="https://rsproxy.cn/rustup"
    ```
以上配置都是为了国内快速访问,如果你网络自由,可以不用配置.

## 第一个程序 {#first-program}
接下来创建第一个rust程序:
```rs [hello/main.rs]
fn main() {
    println!("Hello Rust!");
}
```
- `!` 是宏,当前只需要记住写法.
- `;` rust必须要写分号结尾.
- rust**区分大小写**,`println`的 `p` 不能大写

运行命令是:
```pwsh
rustc .\main.rs
# 如果遇到警告, 可以通过参数解决
rustc --edition 2024 .\main.rs
```