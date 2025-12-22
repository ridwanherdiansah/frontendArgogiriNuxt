<template>
    <div class="flex flex-col gap1 justify-center">

        <!-- card login -->
        <div class="rounded-lg m-4 p-4 gap-2 flex flex-col shadow-xl bg-orange-50">
            <span class="bold text-xl font-bold">Title Login</span>

            <form @submit.prevent="onLogin">
                <!-- email input -->
                <div class="">
                    <p>Email</p>
                    <input 
                        v-model="email"
                        placeholder="Email ..."
                        type="email"
                        class="border rounded w-full h-10 p-2 bg-white border-stone-300"></input>
                </div>

                <!-- password input -->
                <div class="">
                    <p>Password</p>
                    <input 
                        v-model="password"
                        placeholder="Passoword"
                        type="password"
                        class="border rounded w-full h-10 p-2 bg-white border-stone-300"></input>
                </div>

                <!-- button login -->
                <button 
                    type="submit"
                    class="border rounded w-full h-10 mt-2 border-stone-300 bg-gray-300 cursor-pointer hover:bg-black hover:text-white">
                    Sign
                </button>
            </form>
        </div>

        <div class="flex flex-col items-center">
            <p>Use Email and Password to continue</p>
            <a 
                class="cursor-pointer text-gray-700 hover:text-stone-300">
                Registrasi
            </a>
        </div>

    </div>

    <BaseLoading v-if="isLoading" />
    <BaseAlert 
        v-if="isAlert" 
        :title="alertTitle" 
        :message="alertMessage" 
    />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useAuth } from '~/composables/service/useAuth';
import { useCookieHelper } from '~/composables/useCookieHelper';
import BaseAlert from '~/components/base/BaseAlert.vue';
import BaseLoading from '~/components/base/BaseLoading.vue';

const { loginFetch } = useAuth();
const { saveIdentifier } = useCookieHelper();
const isLoading = ref(false)
const isAlert = ref(false)
const alertTitle = ref('')
const alertMessage = ref('')
const email = ref('')
const password = ref('')

const onLogin = async () => {
    try {
        isLoading.value = true

        const result = await loginFetch({
            email: email.value,
            password: password.value
        });

        if (result.status) {

            // save to cookie
            saveIdentifier(result.identifier);

            await navigateTo("/")

        } else {
            alertTitle.value = "Gagal Login"
            alertMessage.value = result.message || "Terjadi masalah."
        }

        isAlert.value = true

    } catch (error) {
        alertTitle.value = "Error!"
        alertMessage.value = "Server Error"
        isAlert.value = true
    } finally {
        isLoading.value = false
    }
}
</script>