<template>
    <div>
        <p>hello</p>
        {{ user.token }}
    </div>
</template>
<script setup>
    import {useUserStore} from '../store/user.js'
    const user = useUserStore();
</script>
<style scoped></style>