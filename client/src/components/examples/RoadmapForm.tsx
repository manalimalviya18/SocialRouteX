import RoadmapForm from '../RoadmapForm';

export default function RoadmapFormExample() {
  return (
    <RoadmapForm 
      onSubmit={(data) => console.log('Form submitted:', data)}
      isGenerating={false}
    />
  );
}
