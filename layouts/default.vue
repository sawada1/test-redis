<template>
    <div>
        <span> navbar </span>
        <header>
            <nuxt-link to="/">Home</nuxt-link>
            <nuxt-link to="/about">About</nuxt-link>
        </header>
        <slot></slot>
        <footer> footer </footer>
    </div>
</template>