type Props = {
  name: string;
  src: string;
};

// TODO : file not found

const Avatar = ({ name, src }: Props) => {
  return (
    <div className="flex items-center">
      <picture>
        <img src={src} className="w-12 h-12 rounded-full mr-4" alt={name} />
      </picture>
      <div className="text-xl font-bold">{name}</div>
    </div>
  );
};

export default Avatar;
