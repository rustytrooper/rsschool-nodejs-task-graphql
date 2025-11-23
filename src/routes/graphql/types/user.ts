import {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLID,
  GraphQLString,
  GraphQLFloat,
  GraphQLList,
} from 'graphql';
import { ProfileType } from './profile.js';
import { PostType } from './post.js';

export const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    balance: { type: new GraphQLNonNull(GraphQLFloat) },
    profile: {
      type: ProfileType,
      resolve: async (src, _, cont) => {
        const user = await cont.prisma.profile.findUnique({
          where: { id: src.id },
          include: { profile: true },
        });

        return user?.profile;
      },
    },
    posts: {
      type: new GraphQLNonNull(new GraphQLList(PostType)),
      resolve: async (src, _, cont) => {
        const user = await cont.prisma.user.findUnique({
          where: { id: src.id },
          include: { posts: true },
        });

        return user?.posts;
      },
    },
    userSubscribedTo: {
      type: new GraphQLNonNull(new GraphQLList(UserType)),
      resolve: async (src, _, cont) => {
        const subscriptions = await cont.prisma.subscribersOnAuthors.findMany({
          where: { subID: src.id },
          include: { author: true },
        });

        return subscriptions?.map((sub) => sub.author);
      },
    },
    subscribedToUser: {
      type: new GraphQLNonNull(new GraphQLList(UserType)),
      resolve: async (src, _, cont) => {
        const subscriptions = await cont.prisma.subscribersOnAuthors.findMany({
          where: { authID: src.id },
          include: { subscriber: true },
        });

        return subscriptions?.map((sub) => sub.subscriber);
      },
    },
  }),
});
