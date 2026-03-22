import type { GetStaticPaths, GetStaticProps } from 'next';
import { ROOMS, getRoomBySlug, getAllRoomSlugs, RoomPageData } from '../../data/rooms';
import RoomPage from '../../components/RoomPage/RoomPage';

// ---- Tipos ----
interface Props {
  room: RoomPageData;
}

// ---- Página ----

export default function RoomDetailPage({ room }: Props) {
  return <RoomPage room={room} />;
}

// ---- Gera os paths estáticos para cada slug ----
export const getStaticPaths: GetStaticPaths = () => {
  const paths = getAllRoomSlugs().map(slug => ({
    params: { title: slug },
  }));
  return { paths, fallback: false };
};

// ---- Injeta os dados da sala como props ----
export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = params?.title as string;
  const room = getRoomBySlug(slug);

  if (!room) {
    return { notFound: true };
  }

  const cleanRoom = JSON.parse(JSON.stringify(room));

  return {
    props: { room: cleanRoom },
  };
};
