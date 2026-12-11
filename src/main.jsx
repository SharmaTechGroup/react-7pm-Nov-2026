import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './components/login/login.jsx'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import { DataBinding } from './components/data-binding/data-binding.jsx'
import { Flipkart } from './components/flipkart/flipkart.jsx'
import { Weather } from './components/weather/weather.jsx'
import { Shopping } from './components/shopping/shopping.jsx'
import { EventDemo } from './components/event-demo/event-demo.jsx'
import { EmiCalculator } from './components/emi-calculator/emi-calculator.jsx'
import { MouseOverDemo } from './components/mouse-over-demo/mouse-over-demo.jsx'
import { MouseDownDemo } from './components/mouse-down-demo/mouse-down-demo.jsx'
import { MouseMoveDemo } from './components/mouse-move-demo/mouse-move-demo.jsx'
import { KeyDemo } from './components/key-demo/key-demo.jsx'
import { DebounceDemo } from './components/debounce-demo/debounce-demo.jsx'
import { StopWatch } from './components/stop-watch/stop-watch.jsx'
import { CarouselDemo } from './components/carousel-demo/carousel-demo.jsx'
import { FormDemo } from './components/form-demo/form-demo.jsx'
import { FormikDemo } from './components/formik-demo/formik-demo.jsx'
import { YupDemo } from './components/yup-demo/yup-demo.jsx'
import { FormikComponentDemo } from './components/formik-component-demo/formik-component-demo.jsx'
import { HookFormDemo } from './components/hook-form-demo/hook-form-demo.jsx'
import { ConditionDemo } from './components/condition-demo/condition-demo.jsx'
import { ControlledDemo } from './components/controlled-demo/controlled-demo.jsx'
import { ContextDemo } from './components/context-demo/context-demo.jsx'
import { DataTransportDemo } from './components/data-transport-demo/data-transport-demo.jsx'
import { ShoppingIndex } from './dummy-shop/shopping-index.jsx'
import { TutorialIndex } from './tutorial/tutorial-index.jsx'
import { FakestoreIndex } from './fakestore/fakestore-index.jsx'
import { CookiesProvider } from 'react-cookie'
import { HookDemo } from './components/hook-demo.jsx'
import { EffectDemo } from './components/effect-demo/effect-demo.jsx'

createRoot(document.getElementById('root')).render(
 
    <CookiesProvider>
        <EffectDemo />
    </CookiesProvider>
  
)
