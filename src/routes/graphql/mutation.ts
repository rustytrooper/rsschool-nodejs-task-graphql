import { GraphQLNonNull, GraphQLObjectType } from 'graphql';
import { UserType } from './types/user.js';
import { ChangeUserInput, createUserInput } from './inputs/userInput.js';
import { ProfileType } from './types/profile.js';
import { ChangeProfileInput, createProfileInput } from './inputs/profileInput.js';
import { PostType } from './types/post.js';
import { ChangePostInput, createPostInput } from './inputs/postInput.js';
import { UUIDType } from './types/uuid.js';

export const schemaMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    createPost: {
      type: PostType,
      args: {
        body: { type: new GraphQLNonNull(createPostInput) },
      },
      resolve: async (_, { body }, cont) => cont.prisma.post.create({ data: body }),
    },
    changePost: {
      type: PostType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        body: { type: new GraphQLNonNull(ChangePostInput) },
      },
      resolve: async (_, { id, body }, cont) =>
        cont.prisma.post.update({ where: { id }, data: body }),
    },
    createProfile: {
      type: ProfileType,
      args: {
        body: { type: new GraphQLNonNull(createProfileInput) },
      },
      resolve: async (_, { body }, cont) => cont.prisma.profile.create({ data: body }),
    },

    changeProfile: {
      type: ProfileType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        body: { type: new GraphQLNonNull(ChangeProfileInput) },
      },
      resolve: async (_, { id, body }, cont) =>
        cont.prisma.profile.update({ where: id, data: body }),
    },
    createUser: {
      type: UserType,
      args: {
        body: { type: new GraphQLNonNull(createUserInput) },
      },
      resolve: async (_, { body }, cont) => cont.prisma.user.create({ data: body }),
    },

    changeUser: {
      type: UserType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        body: { type: new GraphQLNonNull(ChangeUserInput) },
      },
      resolve: async (_, { id, body }, cont) =>
        cont.prisma.user.update({ where: id, data: body }),
    },
  },
});
