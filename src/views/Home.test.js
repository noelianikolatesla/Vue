import { mount, shallowMount } from '@vue/test-utils'
import Home from './Home.vue'   
import { describe, it, expect } from 'vitest'
import { createTestingPinia } from '@pinia/testing'


describe('Home.vue', () => {

  // individual test case es para verificar que el componente se renderiza correctamente
  it('renders the component correcctly', () => {
    const wrapper = mount(Home, {
        global: {
            plugins: [createTestingPinia({
                // definimos los datos iniciales del store para las pruebas, en este caso, el usuario no está logueado
                initialState: {
                    user: {
                        name: 'Test user'
                    },
                //esto hace que las acciones (como getUser) no hagan nada pero existan
                stubActions: true,
                }
            }),
            ],
            //Esto quita los warnings de [Vue warn]: Failed to resolve component: router-link
                stubs: ['router-link', 'router-view']
        },
    });

    expect(wrapper.find('h1').text()).toBe('Home');
  })

  it('incremets the counter correctly', async() => {
    const wrapper = mount(Home, {
            global: {
                plugins: [createTestingPinia({ stubActions: false })], // stubActions: false para que el contador funcione de verdad si está en un store
                stubs: ['router-link', 'router-view']
            }
        });
        
    expect(wrapper.find("#counter").text()).toContain("Counter: 0");

    await wrapper.find("#counter-button").trigger("click");

    expect(wrapper.find("#counter").text()).toContain("Counter: 1");
})

})