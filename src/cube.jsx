import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function Cube() {
    const mountRef = useRef(null);
    const rendererRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const cubeRef = useRef(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // Scene
        const scene = new THREE.Scene();
        sceneRef.current = scene;
        scene.background = new THREE.Color(0xa2c4c9);

        // Camera
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 3;
        cameraRef.current = camera;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Load Texture
        const textureLoader = new THREE.TextureLoader();
        
        //Images
        const textures = {
            front: textureLoader.load('/images/front.jpg'),
            back: textureLoader.load('/images/back.jpg'),
            top: textureLoader.load('/images/top.jpg'),
            bottom: textureLoader.load('/images/bottom.jpg'),
            right: textureLoader.load('/images/right.jpg'),
            left: textureLoader.load('/images/left.jpg')
        };

        // Create cube with different textures
        const materials = [
            new THREE.MeshBasicMaterial({ map: textures.right }),   // +X
            new THREE.MeshBasicMaterial({ map: textures.left }),     // -X  
            new THREE.MeshBasicMaterial({ map: textures.top }),      // +Y
            new THREE.MeshBasicMaterial({ map: textures.bottom }),   // -Y
            new THREE.MeshBasicMaterial({ map: textures.front }),    // +Z
            new THREE.MeshBasicMaterial({ map: textures.back })      // -Z
        ];

        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const cube = new THREE.Mesh(geometry, materials);
        cubeRef.current = cube;
        scene.add(cube);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        // Animate
        const animate = () => {
            requestAnimationFrame(animate);
            
            // Rotate cube
            if (cubeRef.current) {
                cubeRef.current.rotation.x += 0.003;
                cubeRef.current.rotation.y += 0.005;
                cubeRef.current.rotation.z += 0.002;
            }
            
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        // Resize
        const handleResize = () => {
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (rendererRef.current) {
                rendererRef.current.dispose();
            }
            if (mount && renderer.domElement) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div 
            ref={mountRef} 
            style={{ width: "100vw", height: "100vh", background: "#000" }} 
        />
    );
}

export default Cube;