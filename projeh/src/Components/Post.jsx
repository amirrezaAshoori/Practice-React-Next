import React, { useEffect, useReducer, useState } from 'react'
import { DNA } from 'react-loader-spinner'
import Toast from './Toast'

const initialState = {
    postId: 1,
    loading: true,
    toast: { type: 'info', message: '' },
    title: ''
}

export default function Post() {


    // const [hero, setHero] = useState()

    const userAction = (state, action) => {
        switch (action.type) {
            case 'get-post-request':
                return {
                    ...state,
                    postId: action.payload,
                    loading: true,
                    title: ''
                }
            case 'get-post-success':
                return {
                    ...state,
                    title: action.payload.title,
                    loading: false,
                    toast: { type: 'success', message: action.payload.message }
                }
            case 'get-post-failed':
                return {
                    ...state,
                    loading: false,
                    toast: { type: 'error', message: action.payload }
                }
            default:
                break;
        }
    }

    const [state, dispatch] = useReducer(userAction, initialState)


    useEffect(() => {
        (async () => {
            try {
                if (state.postId) {
                    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${state.postId}`)
                    const data = await res.json()
                    console.log(data);
                    if (data.title) {
                        dispatch({ type: 'get-post-success', payload: { title: data.title, message: `loaded Post ${state.postId}` } })

                    } else {
                        dispatch({
                            type: 'get-post-failed',
                            payload: `post with id ${state.postId} not found`
                        })
                    }
                }
            } catch (err) {
            }
        })()
    }, [state.postId])

    const handleChange = (e) => {
        dispatch({ type: 'get-post-request', payload: e.target.value })
    }

    return (
        <div>
            <input type='number' value={state.postId} onChange={handleChange} />
            {state.loading ? <DNA /> : <p>{state.title}</p>}
            <Toast type={state.toast.type} message={state.toast.message} />
        </div>
    )
}



// import React, { useEffect, useState } from 'react'
// import { DNA } from 'react-loader-spinner'
// import Toast from './Toast'

// export default function Post() {
//     const [postId, setPostId] = useState()
//     const [loading, setLoading] = useState(true)
//     const [toast, setToast] = useState({ type: 'info', message: '' })
//     const [title, setTitle] = useState('')


//     const userAction = (type, payload) => {
//         switch (type) {
//             case 'get-post-request':
//                 setPostId(payload)
//                 setLoading(true)
//                 setTitle('')
//                 break;
//             case 'get-post-success':
//                 setTitle(payload.title)
//                 setLoading(false)
//                 setToast({ type: 'success', message: payload.message })
//                 break;
//             case 'get-post-failed':
//                 setLoading(false)
//                 setToast({ type: 'error', message: payload })
//                 break;
//             default:
//                 break;
//         }
//     }


//     useEffect(() => {
//         (async () => {
//             try {
//                 if (postId) {
//                     const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
//                     const data = await res.json()
//                     console.log(data);
//                     if (data.title) {
//                         userAction('get-post-success', { title: data.title, message: `loaded Post ${postId}` })
//                     } else {
//                         userAction('get-post-failed', `post with id ${postId} not found`)

//                     }
//                 }

//             } catch (err) {
//             }
//         })()
//     }, [postId])

//     const handleChange = (e) => {
//         userAction('get-post-request', e.target.value)
//     }

//     return (
//         <div>
//             <input type='number' value={postId} onChange={handleChange} />
//             {loading ? <DNA /> : <p>{title}</p>}
//             <Toast type={toast.type} message={toast.message} />
//         </div>
//     )
// }



// import React, { useEffect, useState } from 'react'
// import { DNA } from 'react-loader-spinner'
// import Toast from './Toast'

// export default function Post() {
//     const [postId, setPostId] = useState()
//     const [loading, setLoading] = useState(true)
//     const [toast, setToast] = useState({ type: 'info', message: '' })
//     const [title, setTitle] = useState('')


//     useEffect(() => {
//         (async () => {
//             try {
//                 if (postId) {
//                     const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
//                     const data = await res.json()
//                     console.log(data);
//                     if (data.title) {
//                         setTitle(data.title)
//                         setLoading(false)
//                         setToast({ type: 'success', message: `loaded Post ${postId}` })
//                     } else {
//                         setLoading(false)
//                         setToast({ type: 'error', message: `post with id ${postId} not found` })
//                     }
//                 }

//             } catch (err) {
//                 // console.log(err);
//                 // setLoading(false)
//                 // setToast({ type: 'error', message: err.message })
//             }
//         })()
//     }, [postId])

//     const handleChange = (e) => {
//         setPostId(e.target.value)
//         setLoading(true)
//         setTitle('')
//     }

//     return (
//         <div>
//             <input type='number' value={postId} onChange={handleChange} />
//             {loading ? <DNA /> : <p>{title}</p>}
//             <Toast type={toast.type} message={toast.message} />
//         </div>
//     )
// }
