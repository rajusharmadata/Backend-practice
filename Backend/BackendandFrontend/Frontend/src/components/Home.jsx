import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [data, setdata] = useState([])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const respons = await axios.get('/api/v1/user')
        const resdata = respons.data.data
        // console.log(resdata)
        setdata(respons.data.data)
      } catch (error) {
        console.log('sommthing is error ')
      }
    }
    fetchUser()
  }, [])
  // console.log(data)

  const navigate = useNavigate()
  return (
    <div className='w-screen h-screen bg-black text-white px-36 py-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h1>Empolyee</h1>
          <p className='text-gray-400'>
            This is the Empolyee page.you can add the Empolyee and show it
          </p>
        </div>
        <div>
          <button
            className='bg-blue-600 px-2 py-1 rounded-sm cursor-pointer'
            onClick={() => navigate('/create/user')}
          >
            Add Empolyee
          </button>
        </div>
      </div>
      <div className=' bg-gray-400 px-3 rounded-sm border border-gray-400'>
        <div className='flex justify-between items-center px-8'>
          <p>Employee</p>
          <p>Title</p>
          <p>role</p>
        </div>
        <div>
          {data.map(item => (
            <div
              className='flex justify-between items-center  border bg-gray-500  border-gray-600 rounded-sm my-4'
              key={item._id}
            >
              <div className='flex justify-center items-center'>
                <img src={item.image} alt='' className='h-10 w-10 rounded-full mx-2' />
                <div>
                  <p>{item.name}</p>
                  <p>{item.email}</p>
                </div>
              </div>
              <div>
                <p>{item.departement}</p>
              </div>
              <div>
                <p>{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
