import { Canvas } from '@react-three/fiber';
import { Suspense, useState, useEffect } from 'react';
import { Experience } from './components/Experience';
import { Loader } from '@react-three/drei';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/portfolio')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
          near: 0.1,
          far: 200
        }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#111']} />
        <Suspense fallback={null}>
          <Experience data={data} />
        </Suspense>
      </Canvas>
      <Loader />
    </>
  );
}

export default App;
